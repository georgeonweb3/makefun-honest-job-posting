// Brutally Honest Job Posting — make.fun program/v1 entry, Node 22.
// Emits one line translating a tech job posting into what it really means.
// The sealed gate wants UTF-8 text of 1 to 200 characters, not only space.

import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "'We're a family' means you'll be guilt-tripped like family and laid off like a contractor.";

const GATE_MAX_CHARS = 200;

function assertGate(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("gate: entry is blank");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("gate: entry must stay on one line");
  }
  // Control bytes would corrupt the sealed scorer's UTF-8 read; refuse them.
  for (const ch of text) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("gate: entry carries a control character");
    }
  }
  if (text.length > GATE_MAX_CHARS) {
    throw new Error(`gate: ${text.length} chars exceeds ${GATE_MAX_CHARS}`);
  }
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function emit(): void {
  assertGate(ENTRY_LINE);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  const staging = join(dir, "entry.txt.staging");
  writeFileSync(staging, ENTRY_LINE, "utf8");
  renameSync(staging, target);
  const landed = readFileSync(target, "utf8");
  if (landed !== ENTRY_LINE) {
    throw new Error("verify: entry.txt does not match the entry line");
  }
  assertGate(landed);
}

emit();
