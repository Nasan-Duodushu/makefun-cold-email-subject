// Cold-Email Subject Line Formula — reusable, under 40 words total.
// Revised: example carries a number and a hated cost, not vague growth.
import { mkdirSync, writeFileSync } from "node:fs";

const formula = "Formula: [First name], [specific result] without [hated cost]?";
const example = "Example: Ana, 12 extra demos without hiring another SDR?";
const entry = `${formula} ${example}`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry.split(/\s+/).length, entry);
