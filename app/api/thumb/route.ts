import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

export const dynamic = "force-dynamic";

export async function GET() {
  const source = await readFile(path.join(process.cwd(), "content", "photo.jpg"));
  const webp = await sharp(source).resize(320).webp({ quality: 70 }).toBuffer();
  return new Response(new Uint8Array(webp), { headers: { "content-type": "image/webp" } });
}
