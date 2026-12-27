/** Facts the pages share. Change them here, not in the pages. */

// Before launch: every "buy" button is disabled, the banner shows and the installers aren't linked.
// This only changes the pages. What really keeps checkout closed is CHECKOUT_ENABLED (see
// app/api/checkout/route.ts), so set both at go-live.
export const COMING_SOON = false;

// The day each page takes effect, such as "January 1, 2027". While it's empty, the page shows a "draft"
// note and stays out of search engines. Set both before checkout opens: customers agree to the terms.
export const TERMS_DATE: string = "December 27, 2026";
export const PRIVACY_DATE: string = "December 27, 2026";

// Stripe's no-code customer portal, where people cancel by themselves. While it's empty, the pages
// and the license email say to cancel by email. Fill it in before launch.
export const PORTAL_URL: string = "https://billing.stripe.com/p/login/3cI7sMceKeij4m1akvdby00";

export const SITE_URL = "https://airecall.app";
export const SUPPORT_EMAIL = "support@airecall.app";
export const RELAY_REPO = "https://github.com/Bits-and-Gigs/ai-recall-relay";

/** The app version the download page links to. Must be a published release. */
export const VERSION = "0.1.4";

export const PRICE = { monthly: "$10", annual: "$96", annualPerMonth: "$8", trialDays: 7 };

export const CTA = COMING_SOON ? "See pricing" : "Start free trial";
