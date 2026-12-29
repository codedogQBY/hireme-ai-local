import { dialog, type BrowserWindow, type OpenDialogOptions } from "electron";
import fs from "node:fs/promises";
import path from "node:path";
import mammoth from "mammoth";

async function parsePdf(filePath: string): Promise<string> {
  const pdfjs = (await import("pdfjs-dist/legacy/build/pdf.mjs")) as any;
  const data = new Uint8Array(await fs.readFile(filePath));
  const document = await pdfjs.getDocument({
    data,
    useWorkerFetch: false,
    isEvalSupported: false,
    useSystemFonts: true,
  }).promise;
  const pages: string[] = [];
  for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber++) {
    const page = await document.getPage(pageNumber);
    const content = await page.getTextContent();
    let text = "";
    for (const item of content.items as Array<{ str?: string; hasEOL?: boolean }>) {
      if (typeof item.str !== "string") {
        continue;
      }
      text += item.str;
      text += item.hasEOL ? "\n" : " ";
    }
    pages.push(text.trim());
  }
  await document.destroy();
  return pages
    .join("\n\n")
    .normalize("NFKC")
    .replace(/([\u4e00-\u9fff])\s+(?=[\u4e00-\u9fff])/g, "$1")
    .replace(/[ \t]+\n/g, "\n")
    .trim();
}

export async function importResumeFile(
  parentWindow: BrowserWindow | null,
): Promise<{ ok: boolean; text?: string; fileName?: string; error?: string }> {
  const options: OpenDialogOptions = {
    title: "导入简历",
    properties: ["openFile"],
    filters: [
      { name: "简历文件", extensions: ["pdf", "docx", "txt", "md"] },
      { name: "所有文件", extensions: ["*"] },
    ],
  };
  const result = parentWindow
    ? await dialog.showOpenDialog(parentWindow, options)
    : await dialog.showOpenDialog(options);
  if (result.canceled || result.filePaths.length === 0) {
    return { ok: false, error: "已取消" };
  }
  const filePath = result.filePaths[0];
  const extension = path.extname(filePath).toLowerCase();
  try {
    let text = "";
    if (extension === ".pdf") {
      text = await parsePdf(filePath);
    } else if (extension === ".docx") {
      const extracted = await mammoth.extractRawText({ path: filePath });
      text = extracted.value;
    } else if (extension === ".txt" || extension === ".md") {
      text = await fs.readFile(filePath, "utf8");
    } else {
      return { ok: false, error: "暂不支持该文件格式，请使用 PDF / DOCX / TXT / MD" };
    }
    const cleaned = text.replace(/\r\n/g, "\n").trim();
    if (!cleaned) {
      return { ok: false, error: "没有从文件中解析出文字" };
    }
    return { ok: true, text: cleaned, fileName: path.basename(filePath) };
  } catch (error) {
    return {
      ok: false,
      error: `解析失败：${error instanceof Error ? error.message : String(error)}`,
    };
  }
}
