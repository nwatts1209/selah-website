// The name shown in "Loading [Page Name]" for a link.
const NAMES: Record<string, string> = {
  "/": "Home",
  "/services": "Services",
  "/about": "About",
  "/blog": "Insights",
  "/book": "Book a Consultation",
  "/business-consultant-chattanooga-tn": "Chattanooga",
  "/privacy": "Privacy",
};
const title = (s: string) => s.replace(/\b([a-z])/g, (m) => m.toUpperCase());

export function pageName(path: string, linkText?: string | null): string {
  if (NAMES[path]) return NAMES[path];
  const text = (linkText ?? "").replace(/\s+/g, " ").replace(/[→←]/g, "").trim();
  if (text && text.length <= 40 && !/^learn more$/i.test(text) && !/^read/i.test(text)) return title(text);
  if (path.startsWith("/blog/")) return "Article";
  const last = path.split("/").filter(Boolean).pop();
  return last ? title(last.replace(/-/g, " ")) : "Page";
}
