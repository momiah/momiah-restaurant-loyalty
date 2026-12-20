# Taco Monster: store assets

| File | Use | Size |
| --- | --- | --- |
| `../../restaurants/taco-monster/assets/icon.png` | App icon (iOS / Expo), no transparency | 1024 × 1024 |
| `../../restaurants/taco-monster/assets/adaptive-icon.png` | Android adaptive icon foreground (logo inside the safe zone, on `#1d1f20`) | 1024 × 1024 |
| `../../restaurants/taco-monster/assets/splash.png` | Splash screen logo (on `#1d1f20`) | 1200 × 532 |
| `graphics/play-icon-512.png` | Play Console → Store listing → App icon | 512 × 512 |
| `graphics/play-feature-graphic-1024x500.png` | Play Console → Store listing → Feature graphic | 1024 × 500 |
| `screenshots/ios/*.png` | App Store Connect → iPhone 6.9" display | 1320 × 2868 |
| `screenshots/android/*.png` | Play Console → Phone screenshots (9:16) | 1080 × 1920 |

All of these come from Taco Monster's logo at `restaurants/taco-monster` → `theme.logoUrl`.

**Screenshots** show the real app's screens on Taco Monster's live menu, in this order:
1. menu
2. choosing fillings
3. basket and checkout
4. rewards and points history

They're taken from a web build of the app (`scripts/screenshots/take.js`) with a demo
customer, "Alex", signed in, and the restaurant shown as open. That screenshot build
only reads from production, never writes. The demo customer's points history is
sample data. To retake them after a design or menu change, see the comment at the top
of `scripts/screenshots/take.js`.
