// Store screenshots of the real app (web build) on the restaurant's live menu.
//
//   MENUDOCK_SCREENSHOTS=1 APP_RESTAURANT=taco-monster npx expo export --platform web --output-dir /tmp/web
//   python3 -m http.server 8765 --directory /tmp/web &
//   node scripts/screenshots/take.js http://localhost:8765 store/taco-monster/screenshots
//
// The screenshot build signs in a demo customer (DemoAuthContext.js) and shows the
// restaurant as open (DemoRestaurantContext.js): it reads production, never writes.
// Sizes: App Store 6.9" iPhone (1320 x 2868) and Google Play phone (1080 x 1920, 9:16).
const path = require("path");
const fs = require("fs");
const { chromium } = require("playwright");

const [url = "http://localhost:8765", outDir = "store/taco-monster/screenshots"] = process.argv.slice(2);

const DEVICES = {
  ios: { width: 440, height: 956, scale: 3 }, // 1320 x 2868
  android: { width: 360, height: 640, scale: 3 }, // 1080 x 1920
};

const settle = (page, ms = 1500) => page.waitForTimeout(ms);

// Each shot starts from a fresh load of the menu screen.
const SHOTS = [
  ["1-menu", async (page) => {
    await page.getByText("Burritos", { exact: true }).click();
  }],
  ["2-choose-your-filling", async (page) => {
    await page.getByText("Burritos", { exact: true }).click();
    await settle(page);
    await page.getByLabel("Add Burrito Monster").click();
    await settle(page, 800);
    const radios = page.getByRole("radio");
    await radios.nth(0).click(); // Chicken
    await radios.nth(4).click(); // second protein: Beef
  }],
  ["3-basket", async (page) => {
    await page.getByText("Tacos", { exact: true }).click();
    await settle(page);
    await page.getByLabel("Add Crunchy Taco").click();
    await settle(page, 800);
    // Tacos ask for a filling: pick the first one and add.
    await page.getByRole("radio").first().click();
    await page.getByText(/^Add/).last().click();
    await settle(page, 800);
    await page.getByText("Fries", { exact: true }).click();
    await settle(page);
    await page.getByLabel("Add Monster Fries").click();
    await settle(page, 800);
    const radio = page.getByRole("radio");
    if (await radio.count()) {
      await radio.first().click();
      await page.getByText(/^Add/).last().click();
    }
    await settle(page, 800);
    await page.getByText("Checkout", { exact: true }).click();
    await settle(page, 800);
    await page.getByPlaceholder("Phone number").fill("07700 900123"); // Ofcom's fictional range
  }],
  ["4-rewards", async (page) => {
    await page.getByLabel("Open menu").click();
    await settle(page, 800);
    await page.getByText("My Account", { exact: true }).click();
  }],
];

(async () => {
  const browser = await chromium.launch();
  for (const [platform, d] of Object.entries(DEVICES)) {
    const dir = path.join(outDir, platform);
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, steps] of SHOTS) {
      const page = await browser.newPage({ viewport: { width: d.width, height: d.height }, deviceScaleFactor: d.scale });
      await page.goto(url, { waitUntil: "load" });
      await page.getByText("Menu", { exact: true }).first().waitFor({ timeout: 30000 });
      await settle(page, 4000); // menu photos
      await steps(page);
      await settle(page, 2500);
      const file = path.join(dir, `${name}.png`);
      await page.screenshot({ path: file });
      console.log(file);
      await page.close();
    }
  }
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
