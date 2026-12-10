import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I set the Wi-Fi password to 'askyourdad' — now guests get bounced between two routers and neither one knows it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
