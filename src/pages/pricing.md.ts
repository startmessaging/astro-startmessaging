/**
 * /pricing.md — plain-markdown pricing for AI assistants and buying agents.
 * Mirrors src/content/pages/pricing.json; update both together.
 */
import type { APIRoute } from 'astro';
import { WA_APP_URL } from '@/lib/constants';
import { usdFor, USD_RATE_NOTE } from '@/lib/usd';
import pricingPage from '@/content/pages/pricing.json';

export const prerender = true;

const UPDATED = pricingPage.updatedAt;

/** "₹2,999 (≈ US$34)" */
const inr = (n: number) => {
  const usd = usdFor(n);
  return `₹${n.toLocaleString('en-IN')}${usd ? ` (≈ ${usd})` : ''}`;
};

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site?.href ?? 'https://startmessaging.com/';

  const content = `# StartMessaging pricing

Last updated: ${UPDATED}. Prices are in INR. Invoices on request. ${USD_RATE_NOTE}

## WhatsApp CRM (global)

Quick answers: Team is ${inr(999)} a month and Business is ${inr(2999)} a month. Meta bills WhatsApp message charges directly to your own WhatsApp Business Account; StartMessaging adds no per-message fee and has no wallet.

StartMessaging is a Meta Tech Provider. You pay StartMessaging a flat monthly CRM subscription. Meta bills WhatsApp message charges directly to your own WhatsApp Business Account; StartMessaging adds no per-message markup.

Every new workspace starts with a 14-day free trial of the Business plan, for up to 3 people, 1,000 contacts and 1,000 API messages. No card is needed for the trial.

| Plan | Monthly | Yearly (12 months for the price of 10) | Seats | For |
|---|---|---|---|---|
| Developer Free | ₹0 | ₹0 | view-only dashboard | API only, 100 API messages a month |
| Developer | from ${inr(100)} | from ${inr(1000)} | view-only dashboard | API only; 1K / 10K / 100K API messages a month at ${inr(100)} / ${inr(499)} / ${inr(999)} a month |
| Team | ${inr(999)} | ${inr(9990)} | 3 | A small team answering customers on one WhatsApp number |
| Business | ${inr(2999)} | ${inr(29990)} | 10 | Growing teams that automate: chatbot flows, segments, A/B tests |
| Enterprise | Custom contract | Custom contract | 25+ | Contract billing |

- Extra seats: ${inr(199)} a month each. Viewers are free.
- Team and up: shared team inbox, campaigns, keyword auto-replies.
- Business adds: chatbot flow builder, WhatsApp Forms, sales pipeline, A/B tests, follow-ups, retargeting.
- Every plan includes the REST API and signed webhooks.
- A workspace without a paid plan moves to Developer Free when the trial ends.
- Self-serve signup is open in every country: verify your mobile with a code sent on WhatsApp at ${WA_APP_URL}/signup

### Meta message charges (paid to Meta, not StartMessaging)

- Since 1 October 2026 every delivered template message is charged by Meta, including utility templates sent inside the 24-hour window.
- Service replies inside the 24-hour customer window are free up to 1,000 per business phone number per month.
- Free entry point: If a customer messages you from a qualifying Click-to-WhatsApp ad in the WhatsApp mobile app and you reply within 24 hours, Meta can waive messaging charges for up to 7 days from your reply. Once the 24-hour customer service window closes, you still need an approved template.
- Rates vary by recipient country and template category. Per-country table: ${siteUrl}whatsapp/meta-pricing (source: https://developers.facebook.com/docs/whatsapp/pricing)

### Common questions

- How much does a WhatsApp CRM cost? Team ${inr(999)} a month (3 seats), Business ${inr(2999)} a month (10 seats), Developer (API only) free for 100 API messages a month or from ${inr(100)} a month. A year costs ten months.
- Who bills WhatsApp messages? Meta, directly to your WhatsApp Business Account, per delivered template message by category and recipient country.
- Is there a per-message fee on top of the plan? No.

## SMS OTP API (India only)

- ₹0.25 per OTP SMS, flat rate. No DLT registration needed.
- Charged only when the OTP is delivered. Failed messages are never charged.
- Prepaid INR wallet. No monthly fee, no minimum commitment.
- Wallet top-ups go through Razorpay, which adds a gateway fee of 2% plus GST on that fee at checkout (about ₹24 on a ₹1,000 top-up). The gateway fee is not refundable.
- 40 free SMS credits to test.

## Links

- Pricing page: ${siteUrl}pricing
- WhatsApp CRM: ${siteUrl}whatsapp
- Sign up: ${WA_APP_URL}/signup
- Contact sales: ${siteUrl}contact
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
