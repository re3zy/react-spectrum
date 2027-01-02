const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const ModuleScopePlugin = require('react-dev-utils/ModuleScopePlugin');
const macros = require('unplugin-parcel-macros');

module.exports = function override(config) {
  config.plugins.unshift(macros.webpack());

  config.resolve.plugins = config.resolve.plugins.filter(
    plugin => !(plugin instanceof ModuleScopePlugin)
  );

  config.optimization.minimizer = config.optimization.minimizer.map(minimizer => {
    if (minimizer && minimizer.constructor.name === 'CssMinimizerPlugin') {
      return new CssMinimizerPlugin({
        minify: CssMinimizerPlugin.parcelCssMinify
      });
    }

    return minimizer;
  });

  return config;
};
