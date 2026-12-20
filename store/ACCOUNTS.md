# Developer accounts: who publishes each restaurant's app

Checked against the store rules in December 2026. Re-check before each new restaurant,
because both stores change their rules.

## Apple

Guideline **4.2.6**, quoted from Apple's live App Review Guidelines (last updated
16 Oct 2026):

> Apps created from a commercialized template or app generation service will be
> rejected unless they are submitted directly by the provider of the app's content.
> These services should not submit apps on behalf of their clients and should offer
> tools that let their clients create customized, innovative apps that provide unique
> customer experiences. Another acceptable option for template providers is to create
> a single binary to host all client content in an aggregated or "picker" model [...]

MenuDock wants one branded app per restaurant, not a picker app. So:

- **Each restaurant has its own Apple Developer Program membership** ($99/year), and
  its app is submitted from that account. The restaurant is "the provider of the app's
  content".
- **MenuDock does the work inside the restaurant's account.** The restaurant invites
  MenuDock's Apple ID in App Store Connect → Users and Access (role: App Manager, or
  Admin to create API keys). EAS builds and submits with an App Store Connect API key
  from *their* account, uploaded to expo.dev.
- **The restaurant's legal name is the seller** on the App Store. A company enrols as
  an Organisation, which needs a free D-U-N-S number (can take a couple of weeks). A
  sole trader enrols as an Individual, which shows their personal name.
- **Pricing:** pass the $99/year on, or build it into MenuDock's fee.

This is the agency model. It's how white-label ordering apps are commonly published,
but it is still App Review's call, and approval isn't guaranteed.

## Google Play

Google has no rule like Apple's 4.2.6 that I could confirm. Options:

- **Publish from MenuDock's Play account** (the one you already have). Simplest. One
  account holds every restaurant's app. Keep written permission from each restaurant to
  use its name and logo, because Play's impersonation policy covers apps that use
  another business's brand.
- **Publish from each restaurant's own Play account** ($25 one-off). This mirrors
  Apple, so the restaurant owns both listings. If MenuDock and a restaurant part ways,
  the restaurant keeps its app and reviews.

**The 12-tester rule** applies to **personal** Play accounts created after
13 Nov 2023: every new app needs a closed test with at least 12 testers opted in for
14 days in a row, then an application for production access (Google says up to about
7 days). For MenuDock that would mean two-plus weeks for *every* restaurant. Google's
page only covers personal accounts. Third-party sources say organisation accounts are
exempt, but I couldn't confirm that on Google's page.

**Recommendation:** if your Play account is personal, register MenuDock as an
organisation (a D-U-N-S number is needed) before the second restaurant. For Taco
Monster, run the closed test now (see `RELEASE_CHECKLIST.md`) rather than waiting.
