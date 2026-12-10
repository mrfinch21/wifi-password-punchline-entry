import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const line =
  "I set the Wi-Fi password to 'askyourdad' — now guests get bounced between two routers and neither one knows it.";

if ([...line].length < 1 || [...line].length > MAX_CHARS) {
  throw new Error(`entry must be 1-${MAX_CHARS} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");

const readBack = readFileSync("/output/entry.txt", "utf8");
if (readBack !== line + "\n") {
  throw new Error("entry.txt did not round-trip byte-identically");
}
