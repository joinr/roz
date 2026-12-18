const path = require('path');
const TerserPlugin = require('terser-webpack-plugin');

module.exports = {
  mode: 'development',
  devtool: false,
  entry: {
    'app-libs': './target/app-index.js',
  },
  output: {
    path: path.resolve(__dirname, 'resources/oz/public/js'),
    filename: '[name].js',
  },
  optimization: {
    minimize: true,
    minimizer: [new TerserPlugin()],
  },
  resolve: {
    alias: {
      react: path.resolve(__dirname, 'node_modules/react'),
      'react-dom': path.resolve(__dirname, 'node_modules/react-dom'),
    },
    fallback: {
      canvas: false,
      fs: false,
      path: false,
      stream: false,
    },
  },
  module: {
    rules: [
      {
        test: /\.m?js$/,
        exclude: /node_modules\/(react|react-dom|create-react-class|@babel|core-js)/,
        use: {
          loader: 'babel-loader',
          options: {
            sourceType: 'unambiguous',
            presets: [
              [
                '@babel/preset-env',
                {
                  targets: 'defaults, last 2 Chrome versions, last 2 Edge versions, node 10',
                },
              ],
            ],
          },
        },
      },
    ],
  },
};
