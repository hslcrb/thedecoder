import { spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
const cwd = fileURLToPath(new URL("./", import.meta.url));
function run(command,args) {
  const r=spawnSync(command,args,{cwd,stdio:"inherit"});
  if (r.error) throw r.error;
  if (r.status!==0) throw new Error(command+" exit "+r.status);
}
run(process.execPath,["generate.mjs"]);
rmSync(new URL("build/",import.meta.url),{recursive:true,force:true});
run("tsc",["--strict","--target","ES2022","--module","commonjs","--jsx","react","--jsxFactory","h","--outDir","build","history.generated.tsx","render.ts"]);
run(process.execPath,["publish.cjs"]);
