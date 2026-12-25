import { PORTAL_URL, SUPPORT_EMAIL } from "@/lib/site";

/** How to cancel: by yourself once Stripe's portal is set up (PORTAL_URL), by email until then. */
export default function Cancel() {
  if (!PORTAL_URL) {
    return <>Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> at any time.</>;
  }
  return <>Open <a href={PORTAL_URL}>Manage subscription</a>, enter the email address you signed up with, and Stripe sends you a link. You can cancel there at any time.</>;
}
