const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Escape text and turn [label](/href) into internal links. */
export function inline(text: string): string {
  return esc(text).replace(
    /\[([^\]]+)\]\(([^)\s]+)\)/g,
    (_, label, href) => `<a href="${href}" class="font-semibold text-navy underline decoration-copper/60 hover:decoration-copper">${label}</a>`,
  );
}

/** Plain text (links stripped) — for JSON-LD and meta. */
export const plain = (text: string) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
