import { sourcePath } from "../source-path.js";

function callsRequireAdmin(statement) {
  const expression =
    statement?.type === "VariableDeclaration"
      ? statement.declarations[0].init
      : statement?.expression;

  return (
    expression?.type === "AwaitExpression" && expression.argument.callee?.name === "requireAdmin"
  );
}

export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      directive: 'actions.ts must start with "use server".',
      serverOnly: 'queries.ts must import "server-only", so it can never reach the browser bundle.',
      actionShape: "Export server actions as `export async function <verb><Noun>Action(…)`.",
      auth: "Anyone can call a server action. Start {{name}} with `await requireAdmin();`.",
    },
  },
  create(context) {
    const path = sourcePath(context);
    const isAuth = path.startsWith("features/auth/");

    if (path.endsWith("/queries.ts")) {
      return {
        Program(node) {
          const guarded = node.body.some(
            ({ type, source }) => type === "ImportDeclaration" && source.value === "server-only",
          );
          if (!guarded) context.report({ node, messageId: "serverOnly" });
        },
      };
    }

    return {
      Program(node) {
        if (node.body[0]?.directive !== "use server") {
          context.report({ node, messageId: "directive" });
        }
      },
      ExportNamedDeclaration(node) {
        if (node.exportKind === "type") return;

        const action = node.declaration;
        if (
          action?.type !== "FunctionDeclaration" ||
          !action.async ||
          !/^[a-z]\w*Action$/.test(action.id.name)
        ) {
          context.report({ node, messageId: "actionShape" });
          return;
        }

        if (!isAuth && !callsRequireAdmin(action.body.body[0])) {
          context.report({ node: action.id, messageId: "auth", data: { name: action.id.name } });
        }
      },
    };
  },
};
