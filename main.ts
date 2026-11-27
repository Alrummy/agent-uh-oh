const fs = require("node:fs");
const path = require("node:path");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
// The agent is on standby, waiting instead of acting.
const entryText = "standby\n";
fs.writeFileSync(path.join(outDir, "entry.txt"), entryText, "utf8");
