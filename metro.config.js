// Metro config for Expo.
// The two resolver tweaks below are required for the Firebase JS SDK on Expo SDK 50+:
// without them, Metro's package-exports resolution picks a Firebase build that does NOT
// register the auth component on React Native. That causes
//   "Component auth has not been registered yet"
// and makes getReactNativePersistence resolve wrong (hence the AsyncStorage warning).
const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);

config.resolver.sourceExts.push("cjs");
config.resolver.unstable_enablePackageExports = false;

module.exports = config;

// Store screenshots (scripts/screenshots): swap in a signed-in demo customer (with a
// points history) and show the restaurant as open. Only when MENUDOCK_SCREENSHOTS=1, which no eas.json profile sets.
if (process.env.MENUDOCK_SCREENSHOTS === "1") {
  const path = require("path");
  const demo = (f) => path.join(__dirname, "scripts", "screenshots", f);
  const upstream = config.resolver.resolveRequest;
  config.resolver.resolveRequest = (context, moduleName, platform) => {
    if (/(^|\/)context\/AuthContext$/.test(moduleName)) return { type: "sourceFile", filePath: demo("DemoAuthContext.js") };
    if (/(^|\/)context\/RestaurantContext$/.test(moduleName)) return { type: "sourceFile", filePath: demo("DemoRestaurantContext.js") };
    if (/(^|\/)lib\/pointsHistory$/.test(moduleName)) return { type: "sourceFile", filePath: demo("DemoPointsHistory.js") };
    return (upstream || context.resolveRequest)(context, moduleName, platform);
  };
}
