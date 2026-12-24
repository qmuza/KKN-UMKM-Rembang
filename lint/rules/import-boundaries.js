import { sourcePath } from "../source-path.js";

const layers = [
  {
    name: "app",
    files: /^(?:app\/|proxy\.ts$)/,
    imports: [
      /^app\/globals\.css$/,
      /^features\/[^/]+\/(?:components\/|queries$)/,
      /^rpc\/router$/,
      /^components\//,
      /^config\//,
      /^lib\//,
    ],
    hint: "Routes compose features. Import a feature's components or queries, never its lib.",
  },
  {
    name: "features",
    files: /^features\//,
    // Every feature may ask who is signed in. Its own folder is allowed below.
    imports: [
      /^features\/auth\/queries$/,
      /^rpc\/(?:base|client|error-message)$/,
      /^components\//,
      /^config\//,
      /^lib\//,
    ],
    hint: "Features do not import each other. Pass data in from the route, or move shared code to components/ or lib/.",
  },
  {
    name: "rpc",
    files: /^rpc\//,
    imports: [
      /^features\/[^/]+\/procedures$/,
      /^features\/auth\/queries$/,
      /^rpc\//,
      /^config\//,
      /^lib\//,
    ],
    hint: "rpc only wires up each feature's procedures.",
  },
  {
    name: "components/ui",
    files: /^components\/ui\//,
    imports: [/^components\/ui\//],
    hint: "Primitives only build on other primitives.",
  },
  {
    name: "components",
    files: /^components\//,
    imports: [/^components\//, /^config\//, /^lib\//],
    hint: "Shared components know nothing about features. Take what you need as props.",
  },
  {
    name: "config",
    files: /^config\//,
    imports: [/^config\//, /^lib\//],
    hint: "Config sits below features and components.",
  },
  {
    name: "lib",
    files: /^lib\//,
    imports: [/^lib\//],
    hint: "lib is the bottom layer.",
  },
];

const databaseClient = /^(?:lib\/supabase\/(?:public|server)$|@supabase\/)/;
const databaseFiles =
  /^(?:lib\/supabase\/|proxy\.ts$|rpc\/base\.ts$|features\/[^/]+\/queries\.ts$)/;

export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      alias:
        'Import "{{source}}" through the "@/" alias, so moving a file never breaks its imports.',
      boundary: '{{layer}} cannot import "@/{{target}}". {{hint}}',
      database:
        '"{{source}}" talks to the database. Only queries.ts, rpc/base.ts, proxy.ts and lib/supabase may import it. Procedures use context.db.',
    },
  },
  create(context) {
    const path = sourcePath(context);
    const layer = layers.find(({ files }) => files.test(path));
    const ownFeature = /^features\/[^/]+\//.exec(path)?.[0];

    function check(node) {
      if (typeof node?.value !== "string" || !layer) return;
      const source = node.value;

      if (source.startsWith(".")) {
        context.report({ node, messageId: "alias", data: { source } });
        return;
      }

      const isLocal = source.startsWith("@/");
      const target = isLocal ? source.slice(2) : source;

      if (databaseClient.test(target) && !databaseFiles.test(path)) {
        context.report({ node, messageId: "database", data: { source } });
        return;
      }
      if (!isLocal || (ownFeature && target.startsWith(ownFeature))) return;

      if (!layer.imports.some((pattern) => pattern.test(target))) {
        context.report({
          node,
          messageId: "boundary",
          data: { layer: layer.name, target, hint: layer.hint },
        });
      }
    }

    return {
      ImportDeclaration: ({ source }) => check(source),
      ExportNamedDeclaration: ({ source }) => check(source),
      ExportAllDeclaration: ({ source }) => check(source),
      ImportExpression: ({ source }) => check(source),
      TSImportType: ({ source, argument }) => check(source ?? argument?.literal),
    };
  },
};
