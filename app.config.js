// Expo config, built per restaurant from restaurants/<slug>/ (see restaurants/index.js).
// Which restaurant: APP_RESTAURANT, set by each build profile in eas.json. Locally,
// `APP_RESTAURANT=taco-monster npx expo start` (Taco Monster is the default).
const { loadRestaurant, expoConfig } = require("./restaurants");

const slug = process.env.APP_RESTAURANT || process.env.EXPO_PUBLIC_RESTAURANT_SLUG || "taco-monster";

module.exports = () => expoConfig(loadRestaurant(slug));
