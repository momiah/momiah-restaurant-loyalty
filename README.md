# Restaurant Loyalty App

The customer-facing loyalty app for a MenuDock restaurant. Each restaurant gets their
own branded build; the **theme, logo and menu all come from the restaurant's MenuDock
config** (the same `restaurants/{id}` record that drives the website and tablet dashboard).

Built with Expo (React Native) + Firebase, on the shared **menudock-platform** project.

## Phase 1 (this build)
- Customers sign up / sign in (Firebase Auth) and see their restaurant's live menu.
- Menu, restaurant details & theme come from Firestore — when the restaurant edits them
  on the tablet dashboard, the app reflects it.
- Buying menu items earns loyalty points (**placeholder: 1 pt / £1**).
- Rich, **reusable theme driven by config** (`theme/defaultTheme.js` → `buildTheme`).
- Two screens reachable from the burger menu: **Menu** and **My Account**.

## Phase 2 (next)
- Offers & deals pushed from the dashboard into the app.
- The real **loyalty points system**: earn rates, tiers, redemption, expiry.

## Which restaurant does a build serve?
One codebase, one app per restaurant. Each restaurant has a folder in `restaurants/`:

```
restaurants/taco-monster/restaurant.json   name, appId, version, colours (brand, splash, icon background), EAS project
restaurants/taco-monster/assets/           icon.png, adaptive-icon.png, splash.png
```

`app.config.js` picks the folder from `APP_RESTAURANT` and builds the Expo config from it:
app name, icon and splash, store id `app.menudock.<appId>` (Android package and iOS
bundle id), deep-link scheme `menudock-<slug>` (the checkout server only accepts
schemes starting with `menudock`), and the slug baked into the build. At run time the
app resolves that slug to its `restaurants/{id}` record and themes itself from it.

**Adding a restaurant** is config only:
1. Copy `restaurants/taco-monster/` to `restaurants/<slug>/` (the slug must match the
   restaurant's `slug` in Firestore) and edit `restaurant.json` and the assets.
2. Add its build profiles to `eas.json`.
3. `npx jest` checks the new config (ids unique, scheme accepted by checkout, etc.).

Store ids can never change once an app is uploaded, so pick `appId` carefully.

## Data model (per restaurant, scoped)
```
restaurants/{id}/menu/{categoryId}          ← menu (shared with website)
restaurants/{id}/customers/{uid}            ← { name, email, points, lifetimePoints }
restaurants/{id}/offers/{offerId}           ← Phase 2
```

## Run locally
```bash
cp .env.example .env     # set APP_RESTAURANT + Firebase (defaults to menudock-platform)
npm install
npm start                # Expo dev server; press w for web, or scan for a device
```

## ⚠️ Points integrity (read before production)
In Phase 1 the client writes points to its own `customers/{uid}` doc for simplicity.
That means a determined user could tamper with their balance. **Before launch, move
points-awarding to the server** — award on the Stripe payment webhook (reuse the
website's Cloud Function) and make `customers/{uid}.points` writable only by the Admin
SDK. The earn logic already lives in one place (`lib/points.js`) to make that swap easy.
