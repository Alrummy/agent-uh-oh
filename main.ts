const fs = require("node:fs");
const path = require("node:path");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
// The joke is that the agent is still recalculating instead of acting.
const entryText = "recalculating\n";
fs.writeFileSync(path.join(outDir, "entry.txt"), entryText, "utf8");
