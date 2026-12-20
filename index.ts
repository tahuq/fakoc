// Pi strip checks for XML documents (typescript, single file, no dependencies)
import { readFileSync, writeFileSync } from "node:fs";

interface Pi {
  index: number;
  target: string;
  start: number;
  end: number;
  line: number;
}

/** Comments and CDATA are matched first so a "<?" inside them is never mistaken for a PI. */
const SKIP_OR_PI = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<\?([^\s?]+)[\s\S]*?\?>/g;

/** Processing instructions in document order, not counting the XML declaration. */
function findPis(xml: string): Pi[] {
  const found: Pi[] = [];
  for (const m of xml.matchAll(SKIP_OR_PI)) {
    const target = m[1];
    const start = m.index ?? 0;
    if (target === undefined || target.toLowerCase() === "xml") continue;
    found.push({
      index: found.length + 1,
      target,
      start,
      end: start + m[0].length,
      line: xml.slice(0, start).split("\n").length,
    });
  }
  return found;
}

function show(p: Pi): string {
  return `[FAIL] fakoc pi=${p.index} line=${p.line} <?${p.target}?> can be stripped`;
}

export function run(args: string[]): number {
  const path = args[0];
  if (path === undefined) {
    console.error("fakoc: no input document given");
    return 2;
  }
  let xml: string;
  try {
    xml = readFileSync(path, "utf8");
  } catch {
    console.error(`fakoc: cannot read ${path}`);
    return 2;
  }
  const pis = findPis(xml);
  if (pis.length === 0) {
    console.log("[OK] fakoc no processing instructions besides the XML declaration");
    return 0;
  }
  for (const p of pis) console.log(show(p));
  return 1;
}

if (/(^|[\\/])index\.(ts|js|mjs|cjs)$/.test(process.argv[1] ?? "")) {
  process.exitCode = run(process.argv.slice(2));
}
