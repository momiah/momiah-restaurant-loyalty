# Release checklist: Taco Monster

Tick these off top to bottom. ☐ = you, 🤖 = Claude (in a PR, with you approving deploys).

## 1. Code (PRs into `main`)
- [ ] Merge **#6** per-restaurant config (momiah-restaurant-loyalty)
- [ ] Merge **#7** EAS profiles. 🤖 updates it after #6 (package.json conflict)
- [ ] Merge **#9** icon, splash, screenshots
- [ ] Merge **restaurant-site#49** `deleteMyAccount`
- [ ] ☐ Approve the deploy: `firebase deploy --only functions:deleteMyAccount`
- [ ] Merge **#8** in-app Delete account (only once #49 is live)
- [ ] Merge **menudock-admin#8** privacy, support and delete-account pages, then ☐ fill in the `[brackets]` in `src/apps/legal.js` after legal review and deploy
- [ ] ☐ Solicitor reviews `store/legal/` and the answers in `store/taco-monster/PRIVACY_ANSWERS.md`
- [ ] Nice to have before review: a "Forgot password?" link on sign-in (there isn't one yet)

## 2. Taco Monster's data (production: ☐ you, or 🤖 with your OK)
- [ ] `contact.email`: a support email (it's empty)
- [ ] `status: "active"` when it's ready to take real orders (it's `pending`, so the
      app says "isn't taking orders")
- [ ] Stripe connected and in live mode for Taco Monster

## 3. Expo (once)
- [ ] ☐ Create an Expo account at expo.dev (free)
- [ ] ☐ On your Mac in this repo: `npx eas-cli login`, then
      `APP_RESTAURANT=taco-monster npx eas-cli init`
- [ ] 🤖 Put the printed project id and your Expo account name into
      `restaurants/taco-monster/restaurant.json` → `eas`

## 4. Google Play
- [ ] ☐ Check your account type: Play Console → Settings (gear) → Developer account → Account details
- [ ] ☐ Create the app: Play Console → **Create app**
  - Name **Taco Monster**, default language English (United Kingdom)
  - **App**, **Free**, then tick the declarations
- [ ] ☐ Fill **App content**:
  - privacy policy URL;
  - App access: give the reviewer a test login;
  - Ads: **No**;
  - content rating questionnaire;
  - target audience: 18+ or 13+, not children;
  - Data safety, from `PRIVACY_ANSWERS.md`;
  - Government apps: **No**;
  - Financial features: **None**;
  - Health: **No**.
- [ ] ☐ **Store listing**: text from `LISTING.md`, graphics and screenshots from `store/taco-monster/`
- [ ] First build to internal testing (below)
- [ ] Closed test with 12 testers for 14 days (below), only if the account is personal and from after Nov 2023
- [ ] ☐ Apply for production access (Dashboard), then roll out to production

## 5. Apple
- [ ] ☐ Taco Monster's business enrols in the Apple Developer Program (see `ACCOUNTS.md`)
- [ ] ☐ They invite you in App Store Connect → Users and Access
- [ ] ☐ App Store Connect → Apps → **+** → New App: iOS, "Taco Monster", bundle id
      `app.menudock.tacomonster`, SKU `menudock-taco-monster`
- [ ] ☐ `npx eas-cli build -p ios --profile taco-monster-production` (it asks to sign in
      to Apple and sets up the certificates), then `npx eas-cli submit -p ios --profile taco-monster-production`
- [ ] ☐ Test it in TestFlight on your iPhone
- [ ] ☐ Fill in the listing, privacy labels and review notes from `LISTING.md` / `PRIVACY_ANSWERS.md`
- [ ] ☐ Submit for review

---

## First Android build to internal testing (install it on your phone)

Do these on your Mac, one at a time:

1. Make the build on Expo's servers (about 15–25 min):
   `npx eas-cli build --platform android --profile taco-monster-production`
   - When asked to generate a new Android keystore, say **yes**.
2. Expo prints a link when it's done. Download the `.aab` from it.
3. Play Console → **Taco Monster** → Test and release → Testing → **Internal testing**
4. **Testers** tab:
   - create an email list with your own Google account's email;
   - save, then copy the **"Join on the web"** link.
5. **Releases** tab → **Create new release**:
   - accept Play app signing if asked;
   - upload the `.aab`;
   - **Next**, then **Save and publish**.
   - (From the second build on, `npx eas-cli submit --platform android --profile taco-monster-production`
     does steps 2–5 for you. Expo's current docs say it can also do the first release, but
     you need a Play service-account key uploaded to expo.dev for that, and the manual
     upload is quicker the first time.)
6. On your Android phone:
   - open the **Join on the web** link, signed in with that Google account;
   - tap **Accept invite**, then **Download it on Google Play**;
   - it can take a few minutes after publishing before the store page shows.

## Closed test (12 testers × 14 days)

Only needed if your Play account is **personal** and was created after 13 Nov 2023.

- **Who:** at least 12 people with Android phones. Invite 15–20, because anyone who
  opts out before day 14 doesn't count. Family, Taco Monster regulars and staff are ideal.
- **How:**
  - Play Console → Testing → **Closed testing** → create a track;
  - add the testers' Google emails as a list;
  - promote the internal build to it;
  - send them the opt-in link.
- **Rules:** they must stay opted in for **14 days in a row**. Opting out and back in
  restarts their count.
- **Ask them to:** place a real order, check points arrive, and reply with anything
  confusing. You need a short summary of their feedback for the production-access
  application.
- **Day 15:** Dashboard → **Apply for production access**. Google says review usually
  takes up to about 7 days.
