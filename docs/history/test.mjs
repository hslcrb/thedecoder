import assert from "node:assert/strict";
import { readFileSync, writeFileSync, existsSync, mkdtempSync, copyFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { generate } from "./generate.mjs";
const source = readFileSync(new URL("history.md",import.meta.url),"utf8");
assert.ok(generate(source).includes("export const pages"));
const bad = {
  missing_locale: source.replace(/## ja\n[\s\S]*?(?=## evidence)/,""),
  duplicate_id: source.replace("### E02 시각화","### E01 시각화"),
  raw_html: source.replace("2026-02-12 최초 커밋 이후","<b>unsafe</b>"),
  unsafe_link: source.replace("https://github.com/hslcrb/thedecoder/commit/9c34fa98d68b16961ee84c21a21ea0359689688f","javascript:bad"),
  missing_evidence: source.replace(/^\[E04.*\n/gm,"")
};
for(const [name,input] of Object.entries(bad)) {
  assert.notEqual(input,source,name);
  assert.throws(()=>generate(input));
  console.log(name+": rejected");
}
const dir=mkdtempSync(join(tmpdir(),"thedecoder-history-"));
try {
  for(const name of ["generate.mjs","render.ts","build.mjs","publish.cjs","history.md"]) copyFileSync(new URL(name,import.meta.url),join(dir,name));
  const run=()=>spawnSync(process.execPath,["build.mjs"],{cwd:dir,encoding:"utf8"});
  const read=lang=>readFileSync(join(dir,"build",lang+".html"),"utf8");
  let result=run(); assert.equal(result.status,0,result.stderr);
  const before=[read("ko"),read("en"),read("ja")];
  writeFileSync(join(dir,"history.md"),source.replace("2026-02-12 최초 커밋 이후","2026-02-12 최초 커밋 이후 (재생성 시험)"));
  result=run(); assert.equal(result.status,0,result.stderr);
  assert.ok(read("ko").includes("재생성 시험"));
  assert.notEqual(read("ko"),before[0]);
  assert.equal(read("en"),before[1]); assert.equal(read("ja"),before[2]);
  writeFileSync(join(dir,"history.md"),bad.missing_locale);
  result=run(); assert.notEqual(result.status,0); assert.match(result.stderr,/Language parity/);
  assert.equal(existsSync(join(dir,"build")),false);
  assert.equal(existsSync(join(dir,"history.generated.tsx")),false);
  writeFileSync(join(dir,"history.md"),source);
  result=run(); assert.equal(result.status,0,result.stderr);
  assert.deepEqual([read("ko"),read("en"),read("ja")],before);
  console.log("build, mutation, unchanged languages, failed-build cleanup, restore: passed");
} finally { rmSync(dir,{recursive:true,force:true}); }
