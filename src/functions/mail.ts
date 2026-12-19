// Helpers for showing email addresses without exposing them to spam scrapers.
// Addresses are stored as separate user/domain parts and only joined in the
// browser, so neither the source, the JS bundle nor the prerendered HTML
// contains a complete address.

export const DEFAULT_MAIL_DOMAIN = "dsavdodeka.nl";

export function buildMail(user: string, domain: string = DEFAULT_MAIL_DOMAIN) {
  return `${user}${String.fromCharCode(64)}${domain}`;
}

/** Scraper-safe text shown before the page has loaded in the browser. */
export function maskedMail(user: string, domain: string = DEFAULT_MAIL_DOMAIN) {
  return `${user} [at] ${domain}`;
}

export type MailPart = string | { user: string; domain: string };

const TOKEN = /\[mail:([^\]|\s]+)(?:\|([^\]\s]+))?\]/g;

/**
 * Splits content text on `[mail:user]` / `[mail:user|domain]` tokens, so
 * content JSON can mention an address without writing it out.
 */
export function splitMailTokens(text: string): MailPart[] {
  const parts: MailPart[] = [];
  let last = 0;
  for (const match of text.matchAll(TOKEN)) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push({ user: match[1] ?? "", domain: match[2] ?? DEFAULT_MAIL_DOMAIN });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}
