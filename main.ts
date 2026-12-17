import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// main.mjs - O(n) CSV dedupe: one read, one pass, one write per file.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
for (const file of readdirSync("/input")) {
  if (!file.endsWith(".in")) continue;
  const lines = readFileSync("/input/" + file, "utf8").split("\\n");
  if (lines.at(-1) === "") lines.pop(); // ignore a single trailing empty line
  const seen = new Set(), out = []; // header + rows already emitted
  for (const line of lines) { // whole-line compare, original order kept
    const before = seen.size;
    seen.add(line); // one Set lookup: size grows only on first occurrence
    if (seen.size !== before) out.push(line);
  }
  writeFileSync("/output/" + file.slice(0, -3) + ".out",
    out.length ? out.join("\\n") + "\\n" : "");
}
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
