import { marked } from "marked";

// Content is written only by Selah admins (enforced by database security). Raw HTML is stripped anyway.
const renderer = new marked.Renderer();
renderer.html = () => "";

export function md(text: string | null | undefined) {
  return marked.parse(text ?? "", { async: false, renderer }) as string;
}
