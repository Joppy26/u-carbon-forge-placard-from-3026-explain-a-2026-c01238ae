import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const placard =
  "This rice cooker boiled rice in twenty minutes with one press of its cook button, then held it warm for hours on a second glowing button, steaming quietly in the corner while its owner forgot it entirely until dinner, and sometimes long after.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), placard, "utf8");
