/**
 * llms.txt — machine-readable site information for LLMs.
 * Per ASTRO_COUNTRY_PLAN.md §9.
 * Substantive content describing the product, services, API, and supported countries.
 */
import type { APIRoute } from 'astro';
import { WA_APP_URL, WA_API_BASE } from '@/lib/constants';
import { USD_RATE_NOTE } from '@/lib/usd';
import { getPublishedPosts } from '@/lib/blog';

const pageModules = import.meta.glob<{ default: { updatedAt?: string } }>(
  '/src/content/pages/**/*.json',
  { eager: true },
);
const UPDATED = Object.values(pageModules)
  .map((m) => m.default?.updatedAt ?? '')
  .filter(Boolean)
  .sort()
  .pop();

export const prerender = true;

export const GET: APIRoute = async ({ site }) => {
  const siteUrl = site?.href ?? 'https://startmessaging.com/';
  const posts = (await getPublishedPosts()).filter(
    (post) =>
      post.id.startsWith('in/') &&
      /alternatives|-vs-startmessaging/.test(post.id),
  );
  const comparisonLinks = posts
    .sort((a, b) => a.id.localeCompare(b.id))
    .map(
      (post) =>
        `- [${post.data.title}](${siteUrl}blog/${post.id.replace(/^in\//, '')})`,
    )
    .join('\n');

  const content = `# StartMessaging
> WhatsApp CRM and Business API for sales and support teams, plus a DLT-free SMS OTP API for India.

Last updated: ${UPDATED}. Machine-readable pricing: ${siteUrl}pricing.md

## About
StartMessaging is a Meta Tech Provider. Its WhatsApp CRM runs on the official WhatsApp Business Platform: a shared team inbox, campaigns, no-code chatbot flows, a CRM with a sales pipeline, and a REST API. Customers connect their own WhatsApp Business Account, and Meta bills message charges to that account directly; StartMessaging charges a flat monthly CRM subscription. It also offers an SMS OTP API for India that needs no DLT registration.

## Products

### WhatsApp CRM (global; localized for 7 countries)
- StartMessaging is a Meta Tech Provider: customers connect their own WhatsApp Business Account through Meta Embedded Signup
- Meta bills WhatsApp messages directly to the customer's own WhatsApp Business Account; StartMessaging charges only a flat CRM subscription (no per-message markup, no wallet)
- App: ${WA_APP_URL}
- Template builder: marketing, utility and authentication templates; carousel, limited-time offer, copy-code, URL, quick-reply, WhatsApp Form, catalog buttons; 16 languages
- Campaigns (Team and up): approved template to tagged contacts, saved audiences or a CSV (up to 50,000 rows), variable mapping, opted-out contacts skipped; send now or schedule 2 minutes to 60 days ahead, campaign calendar, quiet hours, pre-launch check with a Meta cost estimate, pause/resume/cancel, funnel report with Meta charge and recipients export
- Business campaign tools: A/B tests with automatic winner, up to 3 follow-ups that stop on reply, repeating campaigns, engagement segments, retargeting, birthday/date and pipeline-stage audiences, conversions
- Shared team inbox (Team and up): assignment, round-robin, quick replies, search, media viewer, campaign reply context, 24-hour window timer, interactive buttons and lists
- CRM: contacts, tags, custom attributes, notes, CSV import/export, opt-in/opt-out handling, Click-to-WhatsApp ad attribution; kanban sales pipeline with conversions and reply routing on Business
- Automation: keyword auto-replies (Team and up) and a visual chatbot flow builder (Business)
- WhatsApp Forms (Meta Flows, Business) with answers delivered to the inbox, API and webhooks
- Analytics: template performance, message errors, Meta volume and charges by pricing category; agent performance and Meta template insights on Business
- Developer API (every plan): REST at ${WA_API_BASE}/api/v1 with Bearer API keys and 10 scopes, idempotency keys, cursor pagination, signed webhooks (12 event types), OpenAPI reference; send templates (including carousels and limited-time offers) and session messages; conversions API (POST /api/v1/conversions, Business, scope conversions:write); GET /me shows the plan and this month's API message count
- Plans (INR): Developer (API + view-only dashboard, by API messages a month: Developer Free ₹0 for 100, then 1K / 10K / 100K from ₹100 a month), Team ₹999 a month (3 seats), Business ₹2,999 a month (10 seats), Enterprise custom contract; extra seats ₹199 a month, viewers free; a year costs ten months. Every workspace starts with a 14-day free trial of Business (up to 3 people, 1,000 contacts and 1,000 API messages); a workspace without a paid plan moves to Developer Free
- Meta pricing (since 1 Oct 2026): every delivered template is charged, utility included even inside the 24-hour window; service replies are free up to 1,000 per business phone number per month. Free entry point: If a customer messages you from a qualifying Click-to-WhatsApp ad in the WhatsApp mobile app and you reply within 24 hours, Meta can waive messaging charges for up to 7 days from your reply. Once the 24-hour customer service window closes, you still need an approved template.

### SMS OTP API (India Only)
- Send OTP via SMS at ₹0.25 per message
- No DLT registration required — compliance handled by StartMessaging
- POST https://api.startmessaging.com/otp/send to send; poll GET /messages/:id for delivery status (no delivery webhook)
- Indian mobile numbers only (+91 followed by 10 digits); you generate the 4-6 digit OTP and verify it in your own backend
- Hosted OTP generate + verify available on request (part of the Auth API)
- 99%+ delivery rate across Jio, Airtel, Vi, and BSNL
- Rate limits: /otp/send 200 requests per 10 seconds per IP; 1,200 API requests per minute per IP; 3 OTPs per phone number per 5 minutes; higher limits on request
- No idempotency keys: before retrying a timed-out request, check its status via GET /messages/:id to avoid double sends
- Charged only when delivered; failed messages are never charged
- INR prepaid wallet billing with no monthly fees; Razorpay gateway fee (2% plus GST on the fee, about ₹24 on a ₹1,000 top-up) added at checkout and not refundable
- API key authentication via X-API-Key header

### Auth API (India Only, coming soon)
- Managed OTP verification flow
- Send OTP and verify OTP endpoints
- Configurable expiry (default 5 minutes)

## Supported Countries
| Country | Currency | Language | Products |
|---------|----------|----------|----------|
| India (default) | INR ₹ | English | SMS OTP, Auth API, WhatsApp |
| Brazil | BRL R$ | Portuguese | WhatsApp |
| Mexico | MXN $ | Spanish | WhatsApp |
| Indonesia | IDR Rp | Indonesian | WhatsApp |
| UAE | AED د.إ | Arabic | WhatsApp |
| Turkey | TRY ₺ | Turkish | WhatsApp |
| Nigeria | NGN ₦ | English | WhatsApp |

## Pricing
- SMS OTP (India): ₹0.25 per OTP (flat rate, no DLT required), charged only when delivered
- SMS: no monthly fees, no minimum commitment, prepaid wallet; Razorpay gateway fee (2% plus GST on the fee) added at checkout, not refundable
- Invoices on request
- WhatsApp CRM: flat subscription after a 14-day free trial of Business. Developer from ₹100 (≈ US$1.1) a month (Developer Free ₹0), Team ₹999 (≈ US$11), Business ₹2,999 (≈ US$34) a month; Enterprise custom. Meta bills message charges directly to your WhatsApp Business Account
- ${USD_RATE_NOTE}
- Self-serve signup is open in every country (mobile verified with a code sent on WhatsApp): ${WA_APP_URL}/signup
- Full plan table: ${siteUrl}pricing.md

## API Base URLs
- [SMS API](https://api.startmessaging.com)
- [WhatsApp API](${WA_API_BASE}/api/v1) — OpenAPI: ${WA_API_BASE}/api/v1/openapi.json

## Documentation
- [WhatsApp API](${siteUrl}docs/whatsapp/getting-started)
- [WhatsApp API Reference](${siteUrl}docs/whatsapp/api-reference)
- [WhatsApp Webhooks](${siteUrl}docs/whatsapp/webhooks)
- [SMS API](${siteUrl}docs/sms/getting-started)
- [Auth API](${siteUrl}docs/auth-api/getting-started)

## Key Pages
- [Home](${siteUrl})
- [Features](${siteUrl}features)
- [Pricing](${siteUrl}pricing) · [pricing.md](${siteUrl}pricing.md)
- [WhatsApp](${siteUrl}whatsapp)
- [WhatsApp Business API pricing by country (Meta rates table)](${siteUrl}whatsapp/meta-pricing)
- [WhatsApp Shared Team Inbox](${siteUrl}whatsapp/shared-inbox)
- [WhatsApp CRM & Pipeline](${siteUrl}whatsapp/crm)
- [WhatsApp Campaigns & Broadcasts](${siteUrl}whatsapp/broadcast)
- [WhatsApp Chatbot Flows](${siteUrl}whatsapp/chatbot)
- [WhatsApp Template Builder](${siteUrl}whatsapp/templates)
- [WhatsApp Forms](${siteUrl}whatsapp/whatsapp-forms)
- [Click-to-WhatsApp Ads](${siteUrl}whatsapp/click-to-whatsapp-ads)
- [WhatsApp Developer API](${siteUrl}whatsapp/api)
- [WhatsApp API Developer Plan (API-only, free to start)](${siteUrl}whatsapp/developer)
- [SMS](${siteUrl}sms)
- [Get Started (choose WhatsApp or SMS)](${siteUrl}get-started)
- [Blog](${siteUrl}blog)

## Comparisons and alternatives
${comparisonLinks}
- [Contact](${siteUrl}contact)

## Contact
- [Website Contact Page](${siteUrl}contact)
- [SMS Console](https://app.startmessaging.com)
- [WhatsApp CRM](${WA_APP_URL})
`;

  return new Response(content, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
