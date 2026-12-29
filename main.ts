import * as fs from "node:fs";
import * as path from "node:path";

const name = fs.readdirSync("/input").sort()[0];
const text = fs.readFileSync(path.join("/input", name), "utf8");
const swap = (line: string): string => {
  const chars = Array.from(line);
  for (let i = 0; i + 1 < chars.length; i += 2) {
    [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  }
  return chars.join("");
};
const out = text.split("\n").map((line) => swap(line.replace(/\r$/, ""))).join("\n");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(path.join("/output", name.replace(/\.[^.]*$/, "") + ".out"), out);
