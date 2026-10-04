const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [
  path.resolve(monorepoRoot, 'packages'),
  path.resolve(monorepoRoot, 'apps/auth'),
  path.resolve(monorepoRoot, 'apps/dev'),
  path.resolve(monorepoRoot, 'apps/chat'),
  path.resolve(monorepoRoot, 'apps/memo'),
  path.resolve(monorepoRoot, 'apps/photos'),
  path.resolve(monorepoRoot, 'apps/settings'),
];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];

module.exports = config;
