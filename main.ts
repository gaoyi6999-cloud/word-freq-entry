// Top-10 word frequency sprint.
// Reads text, lowercases it, extracts ASCII words [a-z]+, and prints the
// top 10 as "word count" lines, count descending, ties by word ascending.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function solve(input: string): string {
  const counts = new Map<string, number>();
  // Match case-insensitively and lowercase per word: avoids copying a huge
  // input string just to fold case, which keeps the sprint fast on big texts.
  const words = input.match(/[a-z]+/gi) ?? [];
  for (const raw of words) {
    const w = raw.toLowerCase();
    counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  const ranked = [...counts.entries()]
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0))
    .slice(0, 10);
  return ranked.map(([w, c]) => `${w} ${c}`).join("\n") + (ranked.length ? "\n" : "");
}

function main(): void {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  if (existsSync(inputDir)) {
    const files = readdirSync(inputDir).filter((f) => f.endsWith(".in")).sort();
    if (files.length > 0) {
      mkdirSync(outputDir, { recursive: true });
      for (const f of files) {
        writeFileSync(join(outputDir, f.replace(/\.in$/, ".out")), solve(readFileSync(join(inputDir, f), "utf8")));
      }
      return;
    }
  }
  process.stdout.write(solve(readFileSync(0, "utf8")));
}

main();
