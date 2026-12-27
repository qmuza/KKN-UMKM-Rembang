import { sourcePath } from "../source-path.js";

const kebab = "[a-z0-9]+(?:-[a-z0-9]+)*";

const allowedPaths = [
  // Next.js route files. Folders may be dynamic, grouped or parallel segments.
  /^app\/(?:[^/]+\/)*(?:page|layout|template|loading|error|global-error|not-found|default|opengraph-image)\.tsx$/,
  /^app\/(?:[^/]+\/)*route\.ts$/,
  /^app\/(?:sitemap|robots|manifest)\.ts$/,
  /^proxy\.ts$/,
  new RegExp(`^features/${kebab}/(?:procedures|queries|schema|types)\\.ts$`),
  new RegExp(`^features/${kebab}/components/${kebab}\\.tsx$`),
  new RegExp(`^features/${kebab}/lib/${kebab}(?:\\.test)?\\.ts$`),
  new RegExp(`^components/(?:ui/)?${kebab}\\.tsx$`),
  new RegExp(`^rpc/${kebab}\\.ts$`),
  new RegExp(`^config/${kebab}\\.ts$`),
  new RegExp(`^lib/(?:${kebab}/)?${kebab}(?:\\.types|\\.test)?\\.ts$`),
];

export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      misplaced: [
        "src/{{path}} does not fit the project structure. Move it to one of:",
        "  app/**/page.tsx, layout.tsx, route.ts, …  routes only",
        "  features/<name>/procedures.ts             RPC procedures",
        "  features/<name>/schema.ts                 Zod schemas shared with forms",
        "  features/<name>/queries.ts                server reads",
        "  features/<name>/types.ts                  shared types",
        "  features/<name>/components/<name>.tsx     feature UI",
        "  features/<name>/lib/<name>.ts             feature logic",
        "  components/<name>.tsx                     UI shared by features",
        "  components/ui/<name>.tsx                  shadcn primitives",
        "  rpc/<name>.ts                             RPC setup and router",
        "  config/<name>.ts, lib/<name>.ts           app-wide config and helpers",
        "Names are kebab-case.",
      ].join("\n"),
    },
  },
  create(context) {
    const path = sourcePath(context);

    return {
      Program(node) {
        if (!allowedPaths.some((pattern) => pattern.test(path))) {
          context.report({ node, messageId: "misplaced", data: { path } });
        }
      },
    };
  },
};
