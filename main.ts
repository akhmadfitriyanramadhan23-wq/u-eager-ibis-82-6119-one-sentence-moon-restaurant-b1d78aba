// One-Sentence Moon Restaurant Review — entrypoint (Node 22 stdlib only, no network).
//
// Writes one sentence (236 chars) to /output/entry.txt: Chef Armstrong's $2,400
// moon-rock tasting menu arrives cold while waiter Aldrin blames the low gravity
// and the $180 oxygen fee — but the Earthrise through the dome is the finest table
// in the solar system, so book it once and never again. Verdict, complaint,
// recommendation, atmosphere and bill in a single breath.
import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Chef Armstrong's $2,400 moon-rock tasting menu arrives cold while waiter Aldrin blames the low gravity and the $180 oxygen fee, but the Earthrise through the dome is the finest table in the solar system, so book it once and never again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
