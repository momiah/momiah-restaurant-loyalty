# Building and releasing the apps (EAS)

Each restaurant's app is built and uploaded with Expo Application Services (EAS).
The profiles are in `eas.json`; `restaurants/<slug>/` decides what the app is.

## Profiles

| Profile | What it makes | Who it's for |
| --- | --- | --- |
| `<slug>-development` | Android APK / iOS build with the Expo dev client | You, while developing (connects to `npx expo start`) |
| `<slug>-preview` | Android APK / iOS ad-hoc build | Installing on your own phone without a store |
| `<slug>-production` | Android App Bundle (`.aab`) / iOS store build, version code auto-incremented | Play Console and App Store Connect |

The base `development`, `preview` and `production` profiles hold the settings. The
per-restaurant profiles only add `APP_RESTAURANT`. A new restaurant needs three new
profiles plus a `submit` entry, and `npx jest` fails until it has them.

Version numbers: `version` in `restaurant.json` is what customers see (1.0.0).
The build number (Android `versionCode`, iOS `buildNumber`) is stored by EAS
(`appVersionSource: remote`) and goes up by one on every production build.

## What runs where

**On Expo's servers (EAS Build):**
- The native Android and iOS builds, so you don't need Android Studio or Xcode.
- The app signing keys. EAS generates the Android upload keystore and the iOS
  certificate and provisioning profile, and stores them on the Expo project.
- EAS Submit, which uploads a finished build to Play Console or App Store Connect.

**What you do:**
- Create the Expo account (free) and the Play and Apple developer accounts.
- Log in on your Mac (`npx eas-cli login`) and run the build commands below. Or give
  this session an Expo access token through the secure credential form (never in chat).
- Create the store listings in Play Console and App Store Connect.
- Upload store credentials straight to expo.dev, not to chat or the repo:
  - Android: a **Google Play** service account key for EAS Submit. This is a
    separate key made for Play Console, **not** the Firebase service account on
    your Mac.
  - iOS: an App Store Connect API key from the restaurant's Apple account.
- Press the release buttons in the consoles. EAS uploads builds but doesn't publish them.

## One-time setup per restaurant

1. `npx eas-cli login`
2. `APP_RESTAURANT=taco-monster npx eas-cli init`
   - Creates the Expo project `menudock-taco-monster`.
   - `app.config.js` is code, so EAS can't save the project id itself. It prints the
     id instead. Put it, and your Expo account name, in
     `restaurants/taco-monster/restaurant.json` under `eas`:
     `{ "owner": "<expo account>", "projectId": "<id>" }`, then commit.

## Build commands

```bash
# Android App Bundle for Play Console
npx eas-cli build --platform android --profile taco-monster-production

# APK to install straight on an Android phone
npx eas-cli build --platform android --profile taco-monster-preview

# iOS (needs the Apple Developer account)
npx eas-cli build --platform ios --profile taco-monster-production
```

The first Android build asks whether to generate a keystore: answer **yes** and EAS
keeps it. Don't lose the Expo account, because the key that signs updates lives there.

## Uploading

- **Android, first upload:** Google Play doesn't accept a new app's very first bundle
  through its API, so the first `.aab` goes up by hand. See
  `store/RELEASE_CHECKLIST.md` → "First Android build to internal testing".
- **Android, after that:**
  `npx eas-cli submit --platform android --profile taco-monster-production`.
  This uploads to the **internal** track as a draft (`eas.json` → `submit`).
- **iOS:** `npx eas-cli submit --platform ios --profile taco-monster-production`
  uploads to App Store Connect, where it shows up in TestFlight.
