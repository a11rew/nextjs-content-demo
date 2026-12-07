import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { createHash, scryptSync } from "node:crypto";
import { gzipSync } from "node:zlib";
import { JSDOM } from "jsdom";
import createDOMPurify from "dompurify";

const CONTENT_DIR = path.join(process.cwd(), "content");

export type Article = { file: string; html: string; sha256: string; gzipBytes: number; rawBytes: number };

export async function loadArticles(): Promise<Article[]> {
  const window = new JSDOM("").window;
  const purify = createDOMPurify(window);
  const files = (await readdir(CONTENT_DIR)).filter((f) => f.endsWith(".html")).sort();
  return Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(CONTENT_DIR, file));
      return {
        file,
        html: purify.sanitize(raw.toString("utf8")),
        sha256: createHash("sha256").update(raw).digest("hex"),
        gzipBytes: gzipSync(raw).byteLength,
        rawBytes: raw.byteLength,
      };
    }),
  );
}

// A deliberately CPU-bound step, standing in for password hashing or signing.
export function deriveKey(input: string): string {
  return scryptSync(input, "demo-salt", 32).toString("hex");
}
