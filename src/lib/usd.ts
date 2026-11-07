/**
 * Approximate US-dollar amounts next to INR prices, for visitors outside India.
 * Billing stays in INR; the dollar figure is indicative only.
 * Update INR_PER_USD when the rate moves materially.
 */
export const INR_PER_USD = 88;
export const USD_RATE_NOTE = `US$ amounts are approximate at ₹${INR_PER_USD} = US$1; billing is in INR.`;

/** "₹2,999" / "₹2.999" / "2999" → 2999. Dots or commas before exactly three digits are thousands separators. */
function parseInr(raw: string): number {
  const n = raw.trim();
  if (/^\d{1,3}([.,]\d{3})+$/.test(n)) return Number(n.replace(/[.,]/g, ''));
  return Number(n.replace(',', '.'));
}

/** 2999 → "US$34", 100 → "US$1.1". Undefined below ₹1 (per-message SMS rates). */
export function usdFor(inr: number): string | undefined {
  if (!Number.isFinite(inr) || inr < 1) return undefined;
  const usd = inr / INR_PER_USD;
  const amount =
    usd < 10 ? String(Math.round(usd * 10) / 10) : String(Math.round(usd));
  return `US$${amount}`;
}

/** "₹999/month" → "≈ US$11/month"; undefined when the text has no INR amount of ₹1 or more. */
export function usdLabel(text: string): string | undefined {
  const m = /₹\s?(\d[\d.,]*\d|\d)(\/[\p{L}]+)?/u.exec(text);
  if (!m) return undefined;
  const usd = usdFor(parseInr(m[1]));
  return usd && `≈ ${usd}${m[2] ?? ''}`;
}

/**
 * Appends "(≈ US$X)" (or ", ≈ US$X" inside brackets) after every INR amount of ₹1 or more, after any
 * "/month"-style or Turkish "'den"-style suffix so the sentence still reads.
 */
export function withUsd(text: string): string {
  if (!text.includes('₹')) return text;
  return text.replace(
    /₹\s?(\d[\d.,]*\d|\d)((?:\/|')[\p{L}]+)?/gu,
    (match, num: string, _suffix, offset: number, whole: string) => {
      const usd = usdFor(parseInr(num));
      const rest = whole.slice(offset + match.length);
      if (!usd || rest.startsWith(' (≈') || rest.startsWith(', ≈'))
        return match;
      // Already inside brackets: "(from ₹999/month, ≈ US$11)", not nested brackets.
      const before = whole.slice(0, offset);
      const insideBrackets =
        before.split('(').length > before.split(')').length;
      return insideBrackets ? `${match}, ≈ ${usd}` : `${match} (≈ ${usd})`;
    },
  );
}
