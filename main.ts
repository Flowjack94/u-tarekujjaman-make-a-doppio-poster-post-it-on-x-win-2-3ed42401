// make.fun entry program for the Doppio poster bounty.
// The X post that proves the entry lives in POST.json next to this file;
// all this program does is place an exact copy of it in the output
// directory the grader reads. Node 22, standard library only, no network.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

function abort(message: string): never {
  console.error(message);
  process.exit(1);
}

function locatePostJson(): string {
  const scriptDir = resolve(fileURLToPath(import.meta.url), "..");
  return join(scriptDir, "POST.json");
}

function resolveOutputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!dir) abort("MAKEFUN_OUTPUT_DIR is not set");
  return dir;
}

function main(): void {
  const outDir = resolveOutputDir();
  const source = locatePostJson();
  if (!existsSync(source)) abort("POST.json not found next to main.ts");
  const payload = readFileSync(source);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "POST.json"), payload);
  console.log("POST.json copied to", outDir);
}

main();
