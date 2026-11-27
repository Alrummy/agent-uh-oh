const fs = require("node:fs");
const path = require("node:path");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
// The entry jokes that it's still recalculating.
fs.writeFileSync(path.join(outDir, "entry.txt"), "recalculating\n", "utf8");
