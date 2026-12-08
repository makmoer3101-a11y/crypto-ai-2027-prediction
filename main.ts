// Entry for the make.fun bounty "One Bold Line: Crypto and AI Predictions for 2027".
// The program prints one bold prediction into /output/entry.txt.
// Node 22, no network, same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "In 2027, an AI-run prediction market will settle a $100 million election bet before the networks call it, and the networks will quote the market first.";

function checkPrediction(text: string): void {
  // The bounty caps the prediction at 200 characters, so refuse to write a
  // line the sealed scorer would throw out instead of guessing.
  if (text.length > 200) {
    throw new Error(`prediction is ${text.length} chars, over the 200-char cap`);
  }
  // One line means one line. A newline in the middle would split it into
  // two texts and the scorer would see something else entirely.
  if (text.includes("\n")) {
    throw new Error("prediction must be a single line");
  }
  // The prediction should read like a person wrote it, so keep em dashes, en
  // dashes and stacked semicolons out of it and fail here if one slips in.
  if (/[\u2014\u2013;]/.test(text)) {
    throw new Error("prediction must not contain an em dash, en dash or semicolon");
  }
  if (text.trim().length === 0) {
    throw new Error("prediction must not be blank");
  }
}

checkPrediction(PREDICTION);

// The grader calls the program with no arguments, so it writes to /output.
// Passing a directory is only for checking the output locally.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PREDICTION, "utf8");
