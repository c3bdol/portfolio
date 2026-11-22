#!/usr/bin/env node
/**
 * Post-build obfuscation for the static export in ./out
 *
 * Runs after `next build` (see `npm run build:deploy`). Every exported .js
 * bundle is rewritten with:
 *   - control-flow flattening                         → breaks static deobfuscators
 *   - RC4-encrypted string array w/ rotated wrappers  → hides all strings/keys
 *   - self-defending mode                             → locks up if beautified/reformatted
 *   - debug protection (interval trap)                → `debugger` loop while devtools open
 *   - console output disabled                         → runtime introspection is blinded
 *   - hexadecimal identifiers, number expressions     → soup on top of soup
 *   - optional domain lock (OBFUSCATE_DOMAIN_LOCK)    → bundle halts on foreign domains
 *
 * Options are tuned for shipping: dead-code injection and string splitting are
 * off because they inflate bundle size 10–40× for little extra resistance.
 *
 * Environment:
 *   OBFUSCATE_DOMAIN_LOCK   comma-separated hostnames the bundle is allowed to run on
 *                           (e.g. "c3bdol.github.io"). Empty = no domain lock.
 */
import fs from "node:fs";
import path from "node:path";
import JavaScriptObfuscator from "javascript-obfuscator";

const OUT_DIR = path.join(process.cwd(), "out");
const SKIP = [/polyfill/i];

const OPTIONS = {
  compact: true,
  simplify: true,
  identifierNamesGenerator: "hexadecimal",
  numbersToExpressions: true,
  splitStrings: false,
  stringArray: true,
  stringArrayThreshold: 1,
  stringArrayEncoding: ["rc4"],
  stringArrayShuffle: true,
  stringArrayRotate: true,
  stringArrayIndexShift: true,
  stringArrayCallsTransform: true,
  stringArrayCallsTransformThreshold: 0.7,
  stringArrayWrappersCount: 2,
  stringArrayWrappersChainedCalls: true,
  stringArrayWrappersParametersMaxCount: 3,
  stringArrayWrappersType: "function",
  controlFlowFlattening: true,
  controlFlowFlatteningThreshold: 0.5,
  deadCodeInjection: false,
  selfDefending: true,
  debugProtection: true,
  debugProtectionInterval: 2000,
  disableConsoleOutput: true,
  renameGlobals: false,
  transformObjectKeys: false,
};

const domainLock = (process.env.OBFUSCATE_DOMAIN_LOCK || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
if (domainLock.length > 0) {
  OPTIONS.domainLock = domainLock;
  OPTIONS.domainLockRedirect = false;
  console.log(`[obfuscate] domain lock → ${domainLock.join(", ")}`);
}

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, acc);
    else if (entry.isFile() && entry.name.endsWith(".js") && !SKIP.some((re) => re.test(p))) acc.push(p);
  }
  return acc;
}

if (!fs.existsSync(OUT_DIR)) {
  console.error(`[obfuscate] ${OUT_DIR} not found — run \`next build\` first.`);
  process.exit(1);
}

const files = walk(OUT_DIR);
console.log(`[obfuscate] ${files.length} JS files in ${OUT_DIR}`);

const t0 = Date.now();
let inBytes = 0;
let outBytes = 0;

for (const file of files) {
  const src = fs.readFileSync(file, "utf8");
  inBytes += src.length;
  try {
    const result = JavaScriptObfuscator.obfuscate(src, OPTIONS).getObfuscatedCode();
    fs.writeFileSync(file, result);
    outBytes += result.length;
    const rel = path.relative(OUT_DIR, file);
    process.stdout.write(
      `[obfuscate] ${rel}  ${(src.length / 1024).toFixed(0)}K → ${(result.length / 1024).toFixed(0)}K\n`,
    );
  } catch (err) {
    console.error(`[obfuscate] FAILED ${file}: ${err.message}`);
    console.error("[obfuscate] original file left untouched — aborting so no half-protected build ships.");
    process.exit(1);
  }
}

console.log(
  `[obfuscate] done in ${((Date.now() - t0) / 1000).toFixed(1)}s  ` +
    `total ${(inBytes / 1024 / 1024).toFixed(2)}MB → ${(outBytes / 1024 / 1024).toFixed(2)}MB`,
);
