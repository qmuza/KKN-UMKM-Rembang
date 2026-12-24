import { sourcePath } from "../source-path.js";

/** `adminProcedure.input(…).handler(…)` → "adminProcedure" */
function builderName(expression) {
  let node = expression;
  while (node?.type === "CallExpression" || node?.type === "MemberExpression") {
    node = node.type === "CallExpression" ? node.callee : node.object;
  }
  return node?.type === "Identifier" ? node.name : null;
}

function pascalCase(kebab) {
  return kebab.replace(/(?:^|-)([a-z0-9])/g, (_, letter) => letter.toUpperCase());
}

// Features whose records are not named after their folder.
const resources = { auth: "Session" };

export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      name: [
        'Procedure "{{name}}" must be named after what it does to a {{resource}}:',
        "  get{{resource}}ByID    one record, by ID or another unique field",
        "  list{{resource}}       many records",
        "  create{{resource}}, update{{resource}}, delete{{resource}}",
        "A sub-resource follows the same pattern: create{{resource}}Photo.",
      ].join("\n"),
      builder: "Anyone can call a procedure. Build {{name}} from `adminProcedure`.",
      shape: "Export procedures as `export const <verb><Resource> = adminProcedure…`.",
      router: "Register procedures under their own name: `umkm: { createUmkm }`.",
    },
  },
  create(context) {
    const path = sourcePath(context);

    if (path === "rpc/router.ts") {
      return {
        "Property > ObjectExpression > Property"(node) {
          if (!node.shorthand) context.report({ node, messageId: "router" });
        },
      };
    }

    const feature = path.split("/")[1];
    // Visitors must be able to sign in.
    const builders =
      feature === "auth" ? ["adminProcedure", "publicProcedure"] : ["adminProcedure"];
    const resource = resources[feature] ?? pascalCase(feature);
    const validName = new RegExp(
      `^(?:(?:list|create|update|delete)${resource}(?:[A-Z]\\w*)?|get${resource}(?:[A-Z]\\w*)?By[A-Z]\\w*)$`,
    );

    return {
      ExportNamedDeclaration(node) {
        if (node.declaration?.type !== "VariableDeclaration") {
          context.report({ node, messageId: "shape" });
          return;
        }

        for (const { id, init } of node.declaration.declarations) {
          const data = { name: id.name, resource };
          if (!validName.test(id.name) || id.name.endsWith("ById")) {
            context.report({ node: id, messageId: "name", data });
          }
          if (!builders.includes(builderName(init))) {
            context.report({ node: id, messageId: "builder", data });
          }
        }
      },
    };
  },
};
