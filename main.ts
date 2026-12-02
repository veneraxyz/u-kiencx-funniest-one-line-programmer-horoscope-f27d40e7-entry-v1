import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const line: string = "Gemini: Mercury retrograde sets your twins in opposition — one approves your PR, the other requests changes, so you inherit on-call for both.";
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
