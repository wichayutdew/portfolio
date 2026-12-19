import { mkdir } from 'node:fs/promises';
import { head, put } from '@vercel/blob';
import {
  isPortfolioManifest,
  publicManifestUrl,
} from '../src/data/portfolio-content';

const [, , kind, inputPath, mode] = process.argv;
if (
  !inputPath ||
  (kind !== 'listings' && kind !== 'cv') ||
  (mode && mode !== '--apply') ||
  process.argv.length > 5
) {
  throw new Error(
    'Usage: bun run publish:content <listings|cv> <file> [--apply]',
  );
}

const input = Bun.file(inputPath);
if (!(await input.exists())) throw new Error('The input file does not exist.');

const currentUrl = new URL(
  kind === 'cv' ? 'cv.pdf' : publicManifestUrl,
  publicManifestUrl,
);
const response = await fetch(currentUrl, { cache: 'no-cache' });
const etag = response.headers.get('etag');
if (!response.ok || !etag)
  throw new Error('Could not verify the current public blob.');

const previous = new Uint8Array(await response.arrayBuffer());
let payload: string | Uint8Array;
if (kind === 'cv') {
  payload = new Uint8Array(await input.arrayBuffer());
  if (new TextDecoder().decode(payload.subarray(0, 5)) !== '%PDF-') {
    throw new Error('The input is not a PDF.');
  }
} else {
  const next: unknown = await input.json();
  const current: unknown = JSON.parse(new TextDecoder().decode(previous));
  if (!isPortfolioManifest(next) || !isPortfolioManifest(current)) {
    throw new Error(
      'The draft or the current file is not a valid portfolio manifest.',
    );
  }
  if (next.revision !== current.revision) {
    throw new Error(
      'Download the current manifest and apply your edits to that revision.',
    );
  }
  payload =
    JSON.stringify({ ...next, revision: crypto.randomUUID() }, null, 2) + '\n';
}

const pathname = currentUrl.pathname.slice(1);
console.log(
  `${mode === '--apply' ? 'Publish' : 'Dry run'}: ${inputPath} → ${currentUrl}`,
);
if (mode === '--apply') {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token)
    throw new Error(
      'Set BLOB_READ_WRITE_TOKEN for the portfolio-blob store locally.',
    );
  const currentBlob = await head(currentUrl.href, { token });
  if (currentBlob.url !== currentUrl.href || currentBlob.etag !== etag) {
    throw new Error(
      'The blob changed or does not belong to the configured store.',
    );
  }
  const backupDirectory = `.portfolio-backups/${crypto.randomUUID()}`;
  await mkdir(backupDirectory, { recursive: true });
  await Bun.write(`${backupDirectory}/${pathname}`, previous);
  await put(pathname, payload, {
    access: 'public',
    token,
    addRandomSuffix: false,
    allowOverwrite: true,
    ifMatch: etag,
    cacheControlMaxAge: 60,
    contentType: kind === 'cv' ? 'application/pdf' : 'application/json',
  });
  console.log(`Saved the previous file to ${backupDirectory}/${pathname}.`);
}
