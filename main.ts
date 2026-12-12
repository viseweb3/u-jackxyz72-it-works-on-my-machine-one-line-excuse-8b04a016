// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";

// The excuse, with the exact env var that caused it: the new checkout was
// never enabled locally, so the double-click bug only existed in production.
const entry =
  "It works on my machine because my machine is still on last Tuesday's .env, where FEATURE_NEW_CHECKOUT=false and nobody has ever clicked Pay twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
