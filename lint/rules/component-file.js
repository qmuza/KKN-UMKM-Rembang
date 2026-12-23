import { basename } from "node:path";

function exportedNames({ declaration, specifiers }) {
  if (declaration?.type === "VariableDeclaration") {
    return declaration.declarations.map(({ id }) => id.name);
  }
  if (declaration) return [declaration.id.name];
  return specifiers.map(({ exported }) => exported.name ?? exported.value);
}

export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      single:
        "Export only {{expected}} from this file. Move {{name}} to its own file, or to the feature's lib/ if it is not a component.",
      missing: "This file must export a component named {{expected}}, after its file name.",
    },
  },
  create(context) {
    const expected = basename(context.filename, ".tsx")
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("");
    let found = false;

    return {
      ExportNamedDeclaration(node) {
        if (node.exportKind === "type") return;

        for (const name of exportedNames(node)) {
          if (name === expected) found = true;
          else context.report({ node, messageId: "single", data: { expected, name } });
        }
      },
      "Program:exit"(node) {
        if (!found) context.report({ node, messageId: "missing", data: { expected } });
      },
    };
  },
};
