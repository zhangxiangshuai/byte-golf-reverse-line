// Byte golf: reverse each line of the first file in /input and write
// it to /output/<name>.out. Falls back to stdin -> stdout when /input
// has no file (handy for a quick manual test).
import * as fs from "fs";
import * as path from "path";

// Reverse by grapheme cluster (not code unit/code point) so emoji,
// flags and combining accents stay intact; fall back to code points.
const segmenter: any =
  typeof (Intl as any).Segmenter === "function"
    ? new (Intl as any).Segmenter(undefined, { granularity: "grapheme" })
    : null;
const reverseLine = (line: string): string =>
  segmenter
    ? [...segmenter.segment(line)].map((s: any) => s.segment).reverse().join("")
    : [...line].reverse().join("");
const reverseLines = (text: string): string =>
  text
    .split("\n")
    .map((line: string) => reverseLine(line.replace(/\r$/, "")))
    .join("\n");

let first: string | undefined;
try {
  first = fs.readdirSync("/input").sort()[0];
} catch {
  first = undefined;
}

if (first !== undefined) {
  fs.mkdirSync("/output", { recursive: true });
  const text: string = fs.readFileSync(path.join("/input", first), "utf8");
  const outName: string = first.replace(/\.[^.]*$/, "") + ".out";
  fs.writeFileSync(path.join("/output", outName), reverseLines(text));
} else {
  process.stdout.write(reverseLines(fs.readFileSync(0, "utf8")));
}
