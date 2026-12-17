module.exports = {
  presets: [
    ["@babel/preset-env", { targets: { node: "current" } }],
    ["@babel/preset-react", { runtime: "automatic" }],
  ],
  plugins: [
    function transformImportMetaEnv() {
      return {
        visitor: {
          MemberExpression(path) {
            if (
              path.node.object.type === "MetaProperty" &&
              path.node.object.meta.name === "import" &&
              path.node.object.property.name === "meta" &&
              path.node.property.name === "env"
            ) {
              path.replaceWithSourceString("globalThis.__IMPORT_META_ENV__");
            }
          },
        },
      };
    },
  ],
};
