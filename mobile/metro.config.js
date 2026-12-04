// Lets the app import the web app's shared code (../src) and bundled data (../public)
const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);
const webRoot = path.resolve(__dirname, '..');

config.watchFolders = [path.join(webRoot, 'src'), path.join(webRoot, 'public')];
// Files outside mobile/ (e.g. ../public/images) must still resolve react-native from mobile/node_modules
config.resolver.nodeModulesPaths = [path.join(__dirname, 'node_modules')];

module.exports = config;
