// Authorize the exact inline bootstrap scripts emitted by Next for each document.
import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

async function protect(directory) {
  for (const item of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, item.name);
    if (item.isDirectory()) {
      await protect(path);
      continue;
    }
    if (!item.name.endsWith(".html")) continue;
    const html = await readFile(path, "utf8");
    const hashes = new Set();
    for (const [, body] of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) {
      if (body) hashes.add("'sha256-" + createHash("sha256").update(body).digest("base64") + "'");
    }
    const media = new Set(["'self'"]);
    for (const [, src] of html.matchAll(/<source\b[^>]*\bsrc="(https:[^"]+)"/gi)) {
      media.add(new URL(src).origin);
    }
    const policy = [
      "default-src 'self'", "base-uri 'none'", "object-src 'none'", "form-action 'self'",
      "script-src 'self' " + [...hashes].join(" "), "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:", "media-src " + [...media].join(" "),
      "connect-src 'self' https://api.open-meteo.com",
      "frame-src https://w.soundcloud.com https://player-widget.mixcloud.com",
    ].join("; ");
    await writeFile(path, html.replace("<head>", '<head><meta http-equiv="Content-Security-Policy" content="' + policy + '">'));
  }
}
await protect("out");
