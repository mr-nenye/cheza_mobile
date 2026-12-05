const path = require('path');
const { transform } = require('@svgr/core');
const expoTransformer = require(path.join(
  __dirname,
  'node_modules/expo/node_modules/@expo/metro-config/build/babel-transformer.js',
));

const svgrConfig = {
  native: true,
  plugins: ['@svgr/plugin-svgo', '@svgr/plugin-jsx'],
  svgoConfig: {
    plugins: [
      {
        name: 'preset-default',
        params: {
          overrides: {
            inlineStyles: { onlyMatchedOnce: false },
            removeViewBox: false,
            removeUnknownsAndDefaults: false,
            convertColors: false,
          },
        },
      },
    ],
  },
};

module.exports.transform = async ({ src, filename, ...rest }) => {
  if (filename.endsWith('.svg')) {
    const jsx = await transform(src, svgrConfig, { filePath: filename });
    return expoTransformer.transform({ src: jsx, filename, ...rest });
  }
  return expoTransformer.transform({ src, filename, ...rest });
};
