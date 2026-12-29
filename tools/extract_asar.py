#!/usr/bin/env python3
"""Minimal ASAR extractor that tolerates missing app.asar.unpacked entries."""
import json
import os
import struct
import sys


def load_header(f):
    f.seek(0)
    size = struct.unpack("<I", f.read(8)[4:8])[0]
    header_buf = f.read(size)
    json_len = struct.unpack("<I", header_buf[4:8])[0]
    header = json.loads(header_buf[8:8 + json_len].decode("utf-8"))
    return header, size


def main(asar_path, out_dir, unpacked_src=None):
    missing_unpacked = []
    files = 0
    with open(asar_path, "rb") as f:
        header, header_size = load_header(f)
        base = 8 + header_size
        stack = [("", header["files"])]
        while stack:
            rel, node = stack.pop()
            for name, info in node.items():
                child = f"{rel}/{name}" if rel else name
                if "files" in info:
                    stack.append((child, info["files"]))
                    continue
                if info.get("link"):
                    print(f"LINK {child} -> {info['link']}")
                    continue
                target = os.path.join(out_dir, child)
                os.makedirs(os.path.dirname(target), exist_ok=True)
                if info.get("unpacked"):
                    src = os.path.join(unpacked_src or (asar_path + ".unpacked"), child)
                    if os.path.exists(src):
                        with open(src, "rb") as sf, open(target, "wb") as df:
                            df.write(sf.read())
                    else:
                        missing_unpacked.append(child)
                        continue
                else:
                    f.seek(base + int(info["offset"]))
                    data = f.read(info["size"])
                    with open(target, "wb") as df:
                        df.write(data)
                if info.get("executable"):
                    os.chmod(target, 0o755)
                files += 1
    print(f"extracted files: {files}")
    if missing_unpacked:
        print(f"missing unpacked (kept as list): {len(missing_unpacked)}")
        with open(os.path.join(out_dir, "..", "missing-unpacked.txt"), "w") as mf:
            mf.write("\n".join(missing_unpacked) + "\n")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
