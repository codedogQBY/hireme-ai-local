type AudioSource = "system" | "microphone";
type SampleFormat = "f32le" | "s16le";

interface RecorderMetadata {
  encoding?: string;
  isFloat?: boolean;
  bitsPerChannel?: number;
  sampleRate?: number;
  channelsPerFrame?: number;
}

interface AudioRecorder {
  on(event: string, listener: (...args: any[]) => void): unknown;
  start(): Promise<void>;
  stop(): Promise<void>;
  removeAllListeners?(event?: string): unknown;
}

function formatOf(metadata: RecorderMetadata | null | undefined): SampleFormat | null {
  if (!metadata) {
    return null;
  }
  if (typeof metadata.encoding === "string") {
    const encoding = metadata.encoding.toLowerCase();
    if (encoding === "pcm_f32le") {
      return "f32le";
    }
    if (encoding === "pcm_s16le") {
      return "s16le";
    }
  }
  if (metadata.isFloat === true && metadata.bitsPerChannel === 32) {
    return "f32le";
  }
  if (metadata.isFloat === false && metadata.bitsPerChannel === 16) {
    return "s16le";
  }
  return null;
}

class PcmNormalizer {
  private format: SampleFormat = "f32le";
  private carry: Buffer | null = null;

  reset(format: SampleFormat): void {
    this.format = format;
    this.carry = null;
  }

  setFormat(metadata: RecorderMetadata | null | undefined): void {
    const next = formatOf(metadata);
    if (next && next !== this.format) {
      this.format = next;
      this.carry = null;
    }
  }

  push(chunk: Buffer): Float32Array {
    const bytesPerSample = this.format === "f32le" ? 4 : 2;
    const buffer = this.carry ? Buffer.concat([this.carry, chunk]) : chunk;
    const usable = buffer.length - (buffer.length % bytesPerSample);
    this.carry = usable < buffer.length ? Buffer.from(buffer.subarray(usable)) : null;
    const sampleCount = usable / bytesPerSample;
    const output = new Float32Array(sampleCount);
    const view = new DataView(buffer.buffer, buffer.byteOffset, usable);
    if (this.format === "f32le") {
      for (let i = 0; i < sampleCount; i++) {
        const sample = view.getFloat32(i * 4, true);
        output[i] = Number.isFinite(sample) ? sample : 0;
      }
    } else {
      for (let i = 0; i < sampleCount; i++) {
        output[i] = view.getInt16(i * 2, true) / 32768;
      }
    }
    return output;
  }
}

export interface AudioCaptureCallbacks {
  onChunk: (samples: Float32Array) => void;
  onError: (message: string) => void;
  onEnded?: () => void;
}

export class AudioCaptureService {
  private recorder: AudioRecorder | null = null;
  private readonly normalizer = new PcmNormalizer();
  private currentSource: AudioSource = "system";

  get active(): boolean {
    return this.recorder !== null;
  }

  get source(): AudioSource {
    return this.currentSource;
  }

  async start(
    source: AudioSource,
    callbacks: AudioCaptureCallbacks,
  ): Promise<void> {
    await this.stop();
    this.currentSource = source;
    const { recorder, format } =
      source === "microphone"
        ? await this.createMicrophoneRecorder()
        : await this.createSystemRecorder();
    this.attach(recorder, callbacks, format);
    await recorder.start();
    this.recorder = recorder;
  }

  async stop(): Promise<void> {
    const recorder = this.recorder;
    this.recorder = null;
    if (!recorder) {
      return;
    }
    try {
      recorder.removeAllListeners?.();
      await recorder.stop();
    } catch (error) {
      console.warn("[audio] 停止采集失败：", error);
    }
  }

  private attach(
    recorder: AudioRecorder,
    callbacks: AudioCaptureCallbacks,
    initialFormat: SampleFormat,
  ): void {
    this.normalizer.reset(initialFormat);
    recorder.on("metadata", (metadata: RecorderMetadata) => {
      this.normalizer.setFormat(metadata);
    });
    recorder.on("data", (payload: { data?: Buffer } | Buffer) => {
      const chunk = Buffer.isBuffer(payload) ? payload : payload?.data;
      if (!chunk || chunk.length === 0) {
        return;
      }
      const samples = this.normalizer.push(chunk);
      if (samples.length > 0) {
        callbacks.onChunk(samples);
      }
    });
    recorder.on("error", (error: unknown) => {
      const message = error instanceof Error ? error.message : String(error);
      callbacks.onError(message);
    });
    recorder.on("stop", () => {
      if (this.recorder === recorder) {
        this.recorder = null;
        callbacks.onEnded?.();
      }
    });
  }

  private async createSystemRecorder(): Promise<{
    recorder: AudioRecorder;
    format: SampleFormat;
  }> {
    if (process.platform === "darwin") {
      try {
        const audiotee = (await import("audiotee")) as {
          AudioTee: new (options: Record<string, unknown>) => AudioRecorder;
        };
        console.log("[audio] 使用 AudioTee 采集系统声音");
        return {
          recorder: new audiotee.AudioTee({
            sampleRate: 16000,
            chunkDurationMs: 128,
          }),
          // AudioTee 在指定 sampleRate 后输出 16-bit signed PCM（s16le）
          format: "s16le",
        };
      } catch (error) {
        console.warn("[audio] AudioTee 不可用，尝试 native-audio-node：", error);
      }
    }
    const nativeAudio = (await import("native-audio-node")) as {
      SystemAudioRecorder: new (options: Record<string, unknown>) => AudioRecorder;
      ensureSystemAudioPermission?: () => Promise<boolean>;
    };
    if (nativeAudio.ensureSystemAudioPermission) {
      const granted = await nativeAudio.ensureSystemAudioPermission();
      if (!granted) {
        throw new Error("未获得系统音频录制权限，请到系统设置中授权");
      }
    }
    console.log("[audio] 使用 native-audio-node 采集系统声音");
    return {
      recorder: new nativeAudio.SystemAudioRecorder({
        sampleRate: 16000,
        chunkDurationMs: 128,
        stereo: false,
      }),
      format: "s16le",
    };
  }

  private async createMicrophoneRecorder(): Promise<{
    recorder: AudioRecorder;
    format: SampleFormat;
  }> {
    const nativeAudio = (await import("native-audio-node")) as {
      MicrophoneRecorder: new (options: Record<string, unknown>) => AudioRecorder;
      ensureMicrophonePermission?: () => Promise<boolean>;
    };
    if (nativeAudio.ensureMicrophonePermission) {
      const granted = await nativeAudio.ensureMicrophonePermission();
      if (!granted) {
        throw new Error("未获得麦克风权限，请到系统设置中授权");
      }
    }
    console.log("[audio] 使用 native-audio-node 采集麦克风");
    return {
      recorder: new nativeAudio.MicrophoneRecorder({
        sampleRate: 16000,
        chunkDurationMs: 128,
        stereo: false,
      }),
      format: "s16le",
    };
  }
}
