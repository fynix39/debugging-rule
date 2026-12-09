import { mkdirSync, writeFileSync } from "node:fs";

const rule =
  "For a flaky failure, freeze the crime scene before rerunning: capture the seed, inputs, versions, and timing, because the second run destroys the only evidence you had.";

const characterCount = [...rule].length;
const isSingleLine = !/[\r\n]/.test(rule);
if (rule.trim().length === 0 || characterCount > 200 || !isSingleLine) {
  throw new Error("entry must be one non-empty line of at most 200 characters");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", rule + "\n", "utf8");
