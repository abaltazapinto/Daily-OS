// Learn more: https://docs.expo.dev/guides/customizing-metro/
const path = require("node:path");
const { getDefaultConfig } = require("expo/metro-config");

const projectRoot = __dirname;
// Local myapps-ui pilot (Issue #50): linked with `file:`, outside this project.
const myAppsUiRoot = path.resolve(projectRoot, "../../../packages/myapps-ui");

const config = getDefaultConfig(projectRoot);

// Watch the linked package's TypeScript source so the dev server and Fast Refresh see changes.
config.watchFolders = [...config.watchFolders, myAppsUiRoot];

// myapps-ui has no runtime dependencies; its node_modules only holds dev copies of
// react / react-native. Hide them so its files resolve the app's single copies instead.
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
config.resolver.blockList = [
  ...[config.resolver.blockList].flat().filter(Boolean),
  new RegExp(
    `^${escapeRegExp(path.join(myAppsUiRoot, "node_modules"))}(/.*)?$`,
  ),
];
config.resolver.nodeModulesPaths = [
  ...config.resolver.nodeModulesPaths,
  path.join(projectRoot, "node_modules"),
];

module.exports = config;
