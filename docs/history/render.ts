// Minimal static JSX renderer for native-project documentation, no browser JS.
type Child = string | number | Child[];
const escape = (x: string) => x.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
type Element = { html: string };
type Node = string | number | Element | Node[];
const tags = new Set(["main","header","h1","nav","a","section","h2","p","footer"]);
function serialize(n: Node): string {
  if (Array.isArray(n)) return n.map(serialize).join("");
  return typeof n === "object" ? n.html : escape(String(n));
}
export function h(tag: string, props: Record<string,string> | null, ...children: Node[]): Element {
  if (!tags.has(tag)) throw new Error("Invalid tag");
  const attributes = Object.entries(props ?? {}).map(([key, value]) => {
    if (key === "lang" && /^(ko|en|ja)$/.test(value)) return ' lang="'+escape(value)+'"';
    if (key === "href" && (/^(ko|en|ja)\.html$/.test(value) || /^https:\/\/github\.com\/hslcrb\/thedecoder\/(blob|commit)\/[a-f0-9]{40}(\/[A-Za-z0-9_./-]+)?$/.test(value))) return ' href="'+escape(value)+'"';
    throw new Error("Invalid attribute");
  }).join("");
  return {html:"<"+tag+attributes+">"+children.map(serialize).join("")+"</"+tag+">"};
}
export function render(node: Element): string { return serialize(node); }
declare global { namespace JSX { interface IntrinsicElements { [tag: string]: Record<string, unknown> } } }
