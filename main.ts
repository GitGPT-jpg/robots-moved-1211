import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line: robots quietly took over everyday life, no lasers involved.
const line =
  "The robots didn't take over with lasers; my vacuum started judging my crumbs, the fridge suggested a salad, and now I ask the kettle if it's a good time to make tea.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
