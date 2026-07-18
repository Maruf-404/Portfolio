// Mining helper for docs/research/raw/index.html
// Usage:
//   node scripts/mine.mjs dom "<marker>" [before] [after]   — print window around first occurrence
//   node scripts/mine.mjs css "<classname>"                 — print all CSS rules mentioning the class
//   node scripts/mine.mjs count "<marker>"                  — count occurrences + offsets
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../docs/research/raw/index.html", import.meta.url), "utf8");
const [, , cmd, arg, a3, a4] = process.argv;

if (cmd === "dom") {
  const before = parseInt(a3 || "0", 10);
  const after = parseInt(a4 || "3000", 10);
  const idx = html.indexOf(arg);
  if (idx === -1) { console.log("NOT FOUND"); process.exit(0); }
  console.log(html.slice(Math.max(0, idx - before), idx + after));
} else if (cmd === "css") {
  const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map(m => m[1]).join("\n");
  const esc = arg.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(`[^{}]*${esc}[^{}]*\\{[^{}]*\\}`, "g");
  const out = styles.match(re);
  console.log(out ? out.join("\n---\n") : "NO RULES");
} else if (cmd === "count") {
  let i = 0, n = 0, offs = [];
  while ((i = html.indexOf(arg, i)) !== -1) { offs.push(i); n++; i += arg.length; }
  console.log(n, JSON.stringify(offs.slice(0, 20)));
}
