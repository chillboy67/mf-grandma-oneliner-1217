import { mkdirSync, writeFileSync } from "node:fs";

const entry = "I'm not saying you're my favorite, but I hid the good biscuits from your cousins and told them the tin was empty.";
if (entry.includes("\n")) throw new Error("must be one line");
if (entry.length > 120) throw new Error(`length ${entry.length} > 120`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
// Deterministic by construction: fixed text, no clock, no network.
console.log(`wrote ${entry.length} chars`);
