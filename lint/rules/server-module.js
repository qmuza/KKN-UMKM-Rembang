export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      serverOnly: 'queries.ts must import "server-only", so it can never reach the browser bundle.',
    },
  },
  create(context) {
    return {
      Program(node) {
        const guarded = node.body.some(
          ({ type, source }) => type === "ImportDeclaration" && source.value === "server-only",
        );
        if (!guarded) context.report({ node, messageId: "serverOnly" });
      },
    };
  },
};
