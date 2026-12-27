// Revised v3: "six whole days" stretches the fridge's grievance;
// evidence stays as the closing twist and title.
import { mkdirSync, writeFileSync } from "node:fs";
const CHAR_CAP = 280;
const entry =
  "You bought spinach to feel like a person who eats spinach; I kept it alive six whole days, then you ordered noodles and left it to die as evidence.";
function assertWithinCap(line: string, cap: number): void {
  if (line.length > cap) throw new Error(`entry runs ${line.length} chars; the cap allows ${cap}`);
  if (line.includes("\n")) throw new Error("entry must stay on a single line");
}
assertWithinCap(entry, CHAR_CAP);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars used: ${entry.length} of ${CHAR_CAP}`);
