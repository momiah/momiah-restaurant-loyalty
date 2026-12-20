// Every restaurant folder must make a valid, store-ready app config.
const { listRestaurants, loadRestaurant, expoConfig, SERVER_RETURN_URL } = require("../restaurants");

const restaurants = listRestaurants();

it("has Taco Monster", () => {
  expect(restaurants).toContain("taco-monster");
});

describe.each(restaurants)("%s", (slug) => {
  const config = expoConfig(loadRestaurant(slug));

  it("uses MenuDock store ids and a scheme the checkout server accepts", () => {
    expect(config.android.package).toMatch(/^app\.menudock\.[a-z][a-z0-9]*$/);
    expect(config.ios.bundleIdentifier).toBe(config.android.package);
    expect(config.scheme).toBe(`menudock-${slug}`);
    expect(`${config.scheme}://checkout?orderId=cs_1&result=success`).toMatch(SERVER_RETURN_URL);
  });

  it("brands the build for its restaurant", () => {
    expect(config.extra.restaurantSlug).toBe(slug);
    expect(config.name.length).toBeLessThanOrEqual(30);
  });
});

it("gives every restaurant its own store id and Expo project slug", () => {
  const configs = restaurants.map((s) => expoConfig(loadRestaurant(s)));
  const ids = configs.map((c) => c.android.package);
  expect(new Set(ids).size).toBe(ids.length);
  expect(new Set(configs.map((c) => c.slug)).size).toBe(configs.length);
});

it("builds Taco Monster's app", () => {
  const c = expoConfig(loadRestaurant("taco-monster"));
  expect(c).toMatchObject({
    name: "Taco Monster",
    slug: "menudock-taco-monster",
    scheme: "menudock-taco-monster",
    android: { package: "app.menudock.tacomonster" },
    ios: { bundleIdentifier: "app.menudock.tacomonster" },
  });
});

it("app.config.js picks the restaurant from APP_RESTAURANT", () => {
  const before = process.env.APP_RESTAURANT;
  process.env.APP_RESTAURANT = "taco-monster";
  jest.isolateModules(() => {
    expect(require("../app.config")().extra.restaurantSlug).toBe("taco-monster");
  });
  process.env.APP_RESTAURANT = before;
});

it("refuses an unknown or malformed restaurant", () => {
  expect(() => loadRestaurant("nope")).toThrow(/No restaurant "nope"/);
  expect(() => loadRestaurant("../etc")).toThrow(/isn't a restaurant slug/);
});
