# Taco Monster: store listing (draft)

Everything here describes what the app does **today**: collection orders, Stripe
payment, live order tracking, and earning points. Redeeming rewards isn't live yet
("coming soon" in the app), so the listing doesn't promise it. Apple (guideline 2.3)
and Google both reject listings that claim features the app doesn't have. Update this
when redemption ships.

## Both stores

| Field | Value |
| --- | --- |
| App name | **Taco Monster** (12 / 30) |
| Category | Food & Drink (both stores) |
| Price | Free, no in-app purchases (food is paid by card through Stripe, which is allowed for physical goods) |
| Contact email | *(Taco Monster's support email, still to set: `contact.email` is empty in Firestore)* |
| Contact phone | 07587 037206 (from Taco Monster's MenuDock record; confirm it's OK to show publicly) |
| Website | Taco Monster's ordering site |
| Privacy policy URL | `https://menudock.io/apps/taco-monster/privacy` (proposed, see `store/legal/`) |
| Support URL | `https://menudock.io/apps/taco-monster/support` (proposed) |
| Account deletion URL (Play) | `https://menudock.io/apps/taco-monster/delete-account` (proposed) |

## Apple App Store

- **Subtitle** (30 max): `Order tacos, earn rewards` (25)
- **Promotional text** (170 max): `Order your Taco Monster favourites for collection, pay securely and follow your order live. Every £1 earns you points.`
- **Keywords** (100 max, comma separated, no spaces):
  `taco,burrito,mexican,enfield,takeaway,collection,loyalty,points,churros,fries,griller,food,order` (95)
- **Age rating:** 4+. Answer "None" to every content question; the app has no
  user-generated content and no web browsing beyond the Stripe payment page.
- **Copyright:** `2026 <Taco Monster legal entity name>`
- **App Review notes:** give the reviewer a test login (make it in the app once the
  build is in TestFlight) and say: *"Taco Monster is a takeaway in Enfield, UK.
  Ordering is collection only. Payment uses Stripe Checkout in the system browser.
  To delete an account: My Account → Delete account."*

## Google Play

- **Short description** (80 max):
  `Order Taco Monster for collection, track it live and earn points every time.` (77)

## Full description (both stores; Apple 4000 max, Play 4000 max)

```
Hungry? Taco Monster's own app gets your favourites ordered in a few taps, and every order earns you points.

ORDER FOR COLLECTION
Browse our full menu: tacos, burritos, grillers, Monster Fries, churros and more. Pick your fillings and extras, check out, and pay securely by card with Stripe.

FOLLOW YOUR ORDER LIVE
See the moment your order is received, being prepared and ready to collect from 644 Hertford Road, Enfield. No more guessing when to head over.

EARN POINTS ON EVERY ORDER
Get points for every £1 you spend, in the app or on our website with the same email. Your balance and points history are always in My Account. Rewards are on their way.

YOUR ACCOUNT, YOUR CHOICE
Sign up with your email. You can delete your account at any time from My Account.

Taco Monster, Enfield. Follow us on Instagram @tacomonsteruk.
```

## Before submitting, check

- [ ] The earn rate shown in the app matches Taco Monster's `loyalty.pointsPerPound`.
- [ ] Opening times / collection address are still right.
- [ ] Screenshots (`store/taco-monster/screenshots/`) still match the live menu.
