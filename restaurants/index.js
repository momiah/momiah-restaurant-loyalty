// One app per restaurant, from one codebase. Each restaurant has a folder here:
//
//   restaurants/<slug>/restaurant.json   name, store ids, colours, EAS project
//   restaurants/<slug>/assets/           icon.png, adaptive-icon.png, splash.png
//
// app.config.js picks the restaurant from APP_RESTAURANT (set per build profile in
// eas.json) and turns its folder into the Expo config. Adding a restaurant is a new
// folder plus build profiles, no code. Plain Node (no React Native): app.config.js and
// the tests both load it.
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;

// The checkout server (restaurant-site functions/checkout.js) only sends Stripe back
// to return URLs matching this, so every app's scheme must start with "menudock".
const SERVER_RETURN_URL = /^(exps?|menudock[a-z0-9.+-]*):\/\//;

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// The last part of the store id (app.menudock.<appId>): lower-case letters and digits,
// starting with a letter, which both Android packages and iOS bundle ids accept.
const APP_ID = /^[a-z][a-z0-9]*$/;
const HEX = /^#[0-9a-fA-F]{6}$/;
const VERSION = /^\d+\.\d+\.\d+$/;

class RestaurantConfigError extends Error {}

function listRestaurants() {
  return fs
    .readdirSync(ROOT, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(ROOT, d.name, "restaurant.json")))
    .map((d) => d.name)
    .sort();
}

function fail(slug, msg) {
  throw new RestaurantConfigError(`restaurants/${slug}/restaurant.json: ${msg}`);
}

// Reads and checks one restaurant's config. Throws with a clear message on mistakes,
// so a bad config fails the build (and CI) instead of shipping a broken app.
function loadRestaurant(slug) {
  if (!slug || !SLUG.test(slug)) {
    throw new RestaurantConfigError(`"${slug}" isn't a restaurant slug (lower-case words joined by hyphens).`);
  }
  const file = path.join(ROOT, slug, "restaurant.json");
  if (!fs.existsSync(file)) {
    throw new RestaurantConfigError(
      `No restaurant "${slug}". Add restaurants/${slug}/restaurant.json (known: ${listRestaurants().join(", ")}).`
    );
  }
  const r = JSON.parse(fs.readFileSync(file, "utf8"));
  if (r.slug !== slug) fail(slug, `"slug" must be "${slug}" (the folder name).`);
  if (!r.name || typeof r.name !== "string" || r.name.length > 30) {
    fail(slug, `"name" is required and at most 30 characters (the App Store's limit).`);
  }
  if (!APP_ID.test(r.appId || "")) fail(slug, `"appId" must be lower-case letters and digits, starting with a letter.`);
  if (!VERSION.test(r.version || "")) fail(slug, `"version" must look like 1.0.0.`);
  const colors = r.colors || {};
  for (const key of ["primary", "background"]) {
    if (!HEX.test(colors[key] || "")) fail(slug, `"colors.${key}" must be a colour like #ffc800.`);
  }
  for (const key of ["splashBackground", "iconBackground"]) {
    if (colors[key] && !HEX.test(colors[key])) fail(slug, `"colors.${key}" must be a colour like #1d1f20.`);
  }
  return r;
}

const asset = (slug, name) => {
  const rel = `./restaurants/${slug}/assets/${name}`;
  return fs.existsSync(path.join(ROOT, slug, "assets", name)) ? rel : null;
};

// The Expo config for one restaurant's app.
function expoConfig(r) {
  const storeId = `app.menudock.${r.appId}`;
  const scheme = `menudock-${r.slug}`;
  if (!SERVER_RETURN_URL.test(`${scheme}://checkout`)) {
    fail(r.slug, `scheme "${scheme}" wouldn't be accepted by the checkout server.`);
  }
  const icon = asset(r.slug, "icon.png");
  const adaptive = asset(r.slug, "adaptive-icon.png");
  const splash = asset(r.slug, "splash.png");
  const eas = r.eas || {};

  return {
    name: r.name,
    slug: `menudock-${r.slug}`,
    ...(eas.owner ? { owner: eas.owner } : {}),
    version: r.version,
    orientation: "portrait",
    userInterfaceStyle: "automatic",
    scheme,
    ...(icon ? { icon } : {}),
    assetBundlePatterns: ["**/*"],
    ios: {
      bundleIdentifier: storeId,
      supportsTablet: false,
      // The app only uses standard HTTPS, so it's exempt from export-compliance paperwork.
      infoPlist: { ITSAppUsesNonExemptEncryption: false },
    },
    android: {
      package: storeId,
      ...(adaptive ? { adaptiveIcon: { foregroundImage: adaptive, backgroundColor: r.colors.iconBackground || r.colors.background } } : {}),
    },
    web: { bundler: "metro" },
    plugins: [
      "expo-status-bar",
      ...(splash
        ? [["expo-splash-screen", { image: splash, imageWidth: 260, backgroundColor: r.colors.splashBackground || r.colors.primary }]]
        : []),
    ],
    extra: {
      restaurantSlug: r.slug,
      ...(eas.projectId ? { eas: { projectId: eas.projectId } } : {}),
    },
  };
}

module.exports = { listRestaurants, loadRestaurant, expoConfig, RestaurantConfigError, SERVER_RETURN_URL };
