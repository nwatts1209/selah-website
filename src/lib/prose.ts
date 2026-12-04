// Turns the plain article/service HTML (from markdown) into the v4 layout, without changing any words:
// - short lists become a grid of chips, lists of "**Title:** text" become cards (navy under a "Pricing" heading)
// - numbered lists become steps that light up as you scroll (see ScrollFx)
// - a short closing line becomes a dashed "promise" note
// - headings get ids so a contents list can link to them; "1. Title" headings get a large gold number

const strip = (s: string) => s.replace(/<[^>]+>/g, "").trim();
const slug = (s: string) => strip(s).toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export type Heading = { id: string; text: string };

export function enhanceProse(html: string) {
  const headings: Heading[] = [];
  const used = new Set<string>();
  let lastH2 = "";

  // Walk headings and lists in order so each list knows the heading above it.
  html = html.replace(/<h2>([\s\S]*?)<\/h2>|<ul>([\s\S]*?)<\/ul>|<ol>([\s\S]*?)<\/ol>/g, (m: string, h?: string, ul?: string, ol?: string) => {
    if (h !== undefined) {
      lastH2 = strip(h);
      let id = slug(h) || "section";
      while (used.has(id)) id += "-x";
      used.add(id);
      const num = /^(\d+)\.\s+/.exec(h);
      const text = num ? h.slice(num[0].length) : h;
      headings.push({ id, text: strip(text) });
      return num ? `<h2 id="${id}" class="num"><span class="n">${num[1]}</span>${text}</h2>` : `<h2 id="${id}">${h}</h2>`;
    }
    if (ol !== undefined) return `<ol class="p-steps" data-steps>${ol}</ol>`;
    const items = [...(ul ?? "").matchAll(/<li>([\s\S]*?)<\/li>/g)].map((x) => x[1].trim());
    if (items.length >= 4 && items.every((i) => strip(i).length <= 70)) return `<ul class="chips">${items.map((i) => `<li><span>${i}</span></li>`).join("")}</ul>`;
    if (items.length >= 2 && items.every((i) => i.startsWith("<strong>"))) {
      const navy = /pric|cost|fee/i.test(lastH2);
      const lis = items.map((i) => i.replace(/^<strong>([\s\S]*?)<\/strong>\s*:?\s*/, (_: string, t: string) => `<b>${t.replace(/[:.]\s*$/, "")}</b>`).replace(/<\/b>([a-z])/, (_: string, c: string) => `</b>${c.toUpperCase()}`));
      return `<ul class="pcards${navy ? " navy" : ""}">${lis.map((i) => `<li>${i}</li>`).join("")}</ul>`;
    }
    return m;
  });

  // A short last line with no link is a promise ("We never switch a vendor without your approval.")
  html = html.replace(/<p>([^<]{8,90})<\/p>\s*$/, '<p class="promise">$1</p>');
  return { html, headings };
}

// Articles: the last paragraph that points to /book becomes a closing call-to-action box,
// and an unnumbered final section after numbered ones ("What To Do This Week") becomes a navy box.
export function enhanceArticle(html: string) {
  const out = enhanceProse(html);
  let h = out.html;
  const cta = /<p>((?:(?!<\/p>)[\s\S])*href="\/book"(?:(?!<\/p>)[\s\S])*)<\/p>\s*$/.exec(h);
  let tail = "";
  if (cta) { tail = `<div class="endcta"><p>${cta[1]}</p><a class="btn primary" href="/book">Book a Free Consultation</a></div>`; h = h.slice(0, cta.index); }
  const hs = [...h.matchAll(/<h2 id="[^"]+"( class="num")?>/g)];
  const last = hs[hs.length - 1];
  if (last && !last[1] && hs.some((x) => x[1])) h = h.slice(0, last.index) + `<div class="todo">${h.slice(last.index)}</div>`;
  return { html: h + tail, headings: out.headings, hasCta: !!cta };
}

// "Business consulting for Chattanooga businesses." -> ["Business consulting for", "Chattanooga businesses."]
export function accent(title: string, n = 2): [string, string] {
  const w = title.trim().split(/\s+/);
  if (w.length <= n) return ["", title];
  return [w.slice(0, -n).join(" "), w.slice(-n).join(" ")];
}
