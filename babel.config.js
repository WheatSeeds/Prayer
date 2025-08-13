module.exports = {
  presets: ["module:@react-native/babel-preset"],
  plugins: [
    [
      "module-resolver",
      {
        root: ["./src"],
        extensions: [".ts", ".tsx", ".js", ".jsx", ".json"],
        alias: {
          "@app": "./src/app",
          "@entities": "./src/entities",
          "@features": "./src/features",
          "@shared": "./src/shared",
          "@pages": "./src/pages",
          "@widgets": "./src/widgets",
        },
      },
    ],
    [
      "module:react-native-dotenv",
      {
        moduleName: "@env",
        path: ".env",
        safe: false,
        allowUndefined: false,
      },
    ],
  ],
};
