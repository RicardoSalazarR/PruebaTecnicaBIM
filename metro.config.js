const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const SRC_DIR = path.resolve(__dirname, 'src');

const config = {
  resolver: {
    resolveRequest: (context, moduleName, platform) => {
      if (moduleName.startsWith('@/')) {
        return context.resolveRequest(
          context,
          path.join(SRC_DIR, moduleName.slice('@/'.length)),
          platform,
        );
      }

      return context.resolveRequest(context, moduleName, platform);
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
