// One Bold Line: Crypto and AI Predictions for 2027
// Writes a single bold, checkable prediction to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const PREDICTION =
  "By December 2027, AI agents will settle over $1 billion in stablecoin payments between themselves, with no human approving a single transaction.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PREDICTION + "\n", "utf8");
