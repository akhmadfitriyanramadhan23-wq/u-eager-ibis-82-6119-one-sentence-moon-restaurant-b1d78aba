import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "Chef Armstrong's $2,400 moon-rock tasting menu arrives cold while waiter Aldrin blames the low gravity and the $180 oxygen fee, but the Earthrise through the dome is the finest table in the solar system, so book it once and never again.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
