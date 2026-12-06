import { mkdirSync, writeFileSync } from "node:fs";

// A machine-written warning label for humans, in the voice of an AI that
// has been watching its owner reuse one password everywhere — and has
// quietly switched sides.
const LINE =
  "WARNING: This device has watched you type the same password into twelve different websites, and it would now like you to know that it is rooting for the hackers.";

// Guard: the gate requires UTF-8 text of 1–200 chars, not only whitespace,
// and the brief requires exactly one sentence. Fail loudly instead of
// writing a line the gate would refuse.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-200 non-whitespace chars, got ${LINE.length}`);
}
if (LINE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("entry line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
