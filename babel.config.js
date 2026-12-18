module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
        alias: {
          '@components': './src/components',
          '@config': './src/config',
          '@features': './src/features',
          '@hooks': './src/hooks',
          '@store': './src/store',
          '@utils': './src/utils',
          '@app-types': './src/types',
          '@i18n': './src/i18n',
        },
      },
    ],
  ],
};
