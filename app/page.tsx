import os from "node:os";
import { randomUUID } from "node:crypto";
import { deriveKey, loadArticles } from "../lib/content";

export const dynamic = "force-dynamic";

export default async function Home() {
  const started = performance.now();
  const articles = await loadArticles();
  const key = deriveKey(randomUUID());
  const elapsedMs = Math.round(performance.now() - started);

  const runtime = {
    node: process.version,
    platform: `${os.platform()} ${os.arch()}`,
    cpus: os.cpus().length,
    memoryMiB: Math.round(os.totalmem() / 1024 / 1024),
    uptimeS: Math.round(process.uptime()),
  };

  return (
    <main>
      <h1>node-apis</h1>
      <p>
        Rendered on request at {new Date().toISOString()} in {elapsedMs} ms. Derived key {key.slice(0, 16)}…
      </p>
      <h2>Runtime</h2>
      <pre id="runtime">{JSON.stringify(runtime, null, 2)}</pre>
      <p>
        <a href="/api/thumb">/api/thumb</a>: sharp resize of a bundled image. <code>POST /api/digest</code>: hashes the
        request body.
      </p>
      {articles.map((a) => (
        <article key={a.file}>
          <p style={{ color: "#666" }}>
            {a.file}: sha256 {a.sha256.slice(0, 12)}, {a.rawBytes} bytes, {a.gzipBytes} gzipped
          </p>
          <div dangerouslySetInnerHTML={{ __html: a.html }} />
        </article>
      ))}
    </main>
  );
}
