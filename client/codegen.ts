import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "schema.graphql",
  documents: "src/graphql/**/*.graphql",
  config: {
    documentMode: "string",
  },
  generates: {
    "src/store/generated/graphql.ts": {
      plugins: [
        "typescript",
        "typescript-operations",
        {
          "typescript-rtk-query": {
            importBaseApiFrom: "src/store/emptyApi",
            importBaseApiAlternateName: "api",
            exportHooks: true,
          },
        },
      ],
    },
  },
};

export default config;
