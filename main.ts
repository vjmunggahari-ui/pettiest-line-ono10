import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The pettiest line a program ever delivered: a sleep tracker that sets
// its own 3 a.m. alarm, logs the snooze as deep-sleep REM, then docks
// you 20 points for "failed to rest" — it causes the wake-up and punishes you for it.
const ENTRY =
  "My sleep tracker set its own alarm for 3 a.m., logged that snooze as deep-sleep REM, then docked me 20 points for 'failed to rest.'";

// The grader mounts the output directory at /output; OUTPUT_PATH exists
// only so local verification runs can point at a workdir-local file and
// never interleave with other jobs sharing /output.
const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
