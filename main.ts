import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pettiest line a program ever delivered: a sleep tracker that wakes
// you up in the middle of the night to report that you are not sleeping.
const ENTRY =
  "My sleep tracker woke me up at 3 a.m. to tell me I wasn't sleeping well.";

// The grader mounts the output directory at /output; OUTPUT_PATH exists
// only so local verification runs can point at a workdir-local file and
// never interleave with other jobs sharing /output.
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
