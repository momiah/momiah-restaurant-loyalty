// Every restaurant needs development/preview/production build profiles that pick it,
// or its builds would silently fall back to another restaurant's app.
const eas = require("../eas.json");
const fs = require("fs");
const path = require("path");

// Restaurant folders (restaurants/<slug>/restaurant.json), plus Taco Monster always.
const dir = path.join(__dirname, "..", "restaurants");
const folders = fs.existsSync(dir)
  ? fs.readdirSync(dir).filter((d) => fs.existsSync(path.join(dir, d, "restaurant.json")))
  : [];
const restaurants = [...new Set(["taco-monster", ...folders])];

const BASE = ["development", "preview", "production"];

it("has the base profiles", () => {
  for (const p of BASE) expect(eas.build[p]).toBeTruthy();
  expect(eas.build.production.android.buildType).toBe("app-bundle");
  expect(eas.cli.appVersionSource).toBe("remote");
});

describe.each(restaurants)("%s", (slug) => {
  it.each(BASE)("has a %s profile that builds this restaurant", (p) => {
    const profile = eas.build[`${slug}-${p}`];
    expect(profile).toEqual(expect.objectContaining({ extends: p, env: expect.objectContaining({ APP_RESTAURANT: slug }) }));
  });

  it("submits production builds", () => {
    expect(eas.submit[`${slug}-production`]).toBeTruthy();
  });
});
