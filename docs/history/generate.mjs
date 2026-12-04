import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
const root = new URL("./", import.meta.url);
const languages = ["ko", "en", "ja"];

export function generate(markdown) {
  const rows = markdown.replace(/\r\n/g, "\n").split("\n").filter(x => x.trim());
  const first = rows.shift();
  if (!first?.startsWith("# ")) throw new Error("Missing document title");
  const title = first.slice(2);
  const sections = Object.fromEntries(languages.map(l => [l, []]));
  const links = [];
  const seen = new Set();
  let locale = "", current = null;
  for (const line of rows) {
    if (/^## (ko|en|ja|evidence)$/.test(line)) {
      locale = line.slice(3);
      if (seen.has(locale)) throw new Error("Duplicate section: " + locale);
      seen.add(locale);
      current = null;
    } else if (locale === "evidence") {
      const m = line.match(/^\[(E\d{2} [^\[\]<>]+)\]\((https:\/\/github\.com\/hslcrb\/thedecoder\/(?:blob|commit)\/[a-f0-9]{40}(?:\/[A-Za-z0-9_./-]+)?)\)$/);
      if (!m || m[2].split("/").includes("..")) throw new Error("Invalid evidence link");
      links.push({ label: m[1], href: m[2] });
    } else if (languages.includes(locale)) {
      const m = line.match(/^### (E\d{2}) (.+)$/);
      if (m) {
        current = { id: m[1], heading: m[2], body: [] };
        sections[locale].push(current);
      } else {
        if (!current || /^[#*\[\x60]/.test(line) || /[<>]/.test(line)) throw new Error("Unsupported Markdown block");
        current.body.push(line);
      }
    } else throw new Error("Unexpected content");
  }
  const signature = list => list.map(x => x.id).join(",");
  if (!seen.has("evidence") || !sections.ko.length) throw new Error("Missing evidence or content");
  for (const l of languages) {
    if (!seen.has(l) || signature(sections[l]) !== signature(sections.ko) ||
        new Set(sections[l].map(x => x.id)).size !== sections[l].length ||
        sections[l].some(x => !x.body.length)) throw new Error("Language parity: " + l);
  }
  const ids = new Set(sections.ko.map(x => x.id));
  if (links.some(x => !ids.has(x.label.slice(0,3))) || [...ids].some(id => !links.some(x => x.label.startsWith(id + " ")))) throw new Error("Evidence parity");
  const data = JSON.stringify({title, sections, links}, null, 2).replace(/</g, "\\u003c");
  return '// Generated from history.md; do not edit.\nimport { h, render } from "./render";\nconst data = ' + data + ' as const;\nexport const pages = (["ko","en","ja"] as const).map(lang => ({ lang, html: render(<main lang={lang}><header><h1>{data.title}</h1><nav>{["ko","en","ja"].map(l => <a href={l+".html"}>{l.toUpperCase()}</a>)}</nav></header>{data.sections[lang].map(s => <section><h2>{s.id+" "+s.heading}</h2>{s.body.map(p => <p>{p}</p>)}</section>)}<footer><h2>Evidence / 근거 / 根拠</h2>{data.links.map(e => <p><a href={e.href}>{e.label}</a></p>)}</footer></main>) }));\n';
}
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const source = readFileSync(new URL("history.md", root), "utf8");
  const result = generate(source);
  writeFileSync(new URL("history.generated.tsx", root), result);
}
