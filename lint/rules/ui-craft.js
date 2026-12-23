const bannedClasses = [
  {
    pattern: /(?:^|[\s:])transition-all(?=$|\s)/,
    message:
      'Avoid "transition-all". Transition only the specific properties that change (e.g. "transition-colors" or "transition-[transform,opacity]").',
  },
  {
    pattern: /(?:^|[\s:])(?:scale-0|zoom-in-0|zoom-out-0)(?=$|\s)/,
    message:
      'Avoid scaling from zero ("scale-0" / "zoom-*-0"). Start from "scale-95" or "zoom-*-95" with opacity.',
  },
  {
    pattern: /(?:^|[\s:])ease-in(?=$|\s)/,
    message: 'Avoid "ease-in" on UI transitions. Use "ease-out" or "ease-[var(--ease-out)]".',
  },
  {
    pattern: /(?:^|[\s:])font-(?:extrabold|black)(?=$|\s)/,
    message:
      'Avoid "font-extrabold" / "font-black". Use "font-medium" or "font-semibold" and let size and color carry hierarchy.',
  },
  {
    pattern: /(?:^|[\s:])animate-(?:bounce|ping)(?=$|\s)/,
    message: 'Avoid decorative "animate-bounce" / "animate-ping".',
  },
  {
    pattern: /(?:^|[\s:])(?:min-)?h-screen(?=$|\s)/,
    message:
      'Avoid "h-screen" / "min-h-screen" (100vh overflows mobile URL bars). Use "h-dvh", "min-h-dvh", or "min-h-svh".',
  },
  {
    pattern: /(?:^|[\s:])cursor-pointer(?=$|\s)/,
    message:
      'Avoid ad-hoc "cursor-pointer". Interactive controls inherit "--cursor-interactive" from src/app/globals.css.',
  },
];

function checkClassString(context, node, value) {
  for (const { pattern, message } of bannedClasses) {
    if (pattern.test(value)) {
      context.report({ node, messageId: "craft", data: { message } });
    }
  }
}

const expressionHandlers = {
  Literal(context, node) {
    if (typeof node.value === "string") checkClassString(context, node, node.value);
  },
  TemplateLiteral(context, node) {
    for (const quasi of node.quasis) checkClassString(context, quasi, quasi.value.raw);
    for (const expr of node.expressions) inspectExpression(context, expr);
  },
  ConditionalExpression(context, node) {
    inspectExpression(context, node.consequent);
    inspectExpression(context, node.alternate);
  },
  LogicalExpression(context, node) {
    inspectExpression(context, node.right);
  },
  CallExpression(context, node) {
    for (const arg of node.arguments) inspectExpression(context, arg);
  },
  ArrayExpression(context, node) {
    for (const elem of node.elements) inspectExpression(context, elem);
  },
  ObjectExpression(context, node) {
    for (const prop of node.properties) {
      if (prop.type === "Property") inspectExpression(context, prop.value);
    }
  },
};

function inspectExpression(context, node) {
  const handler = node ? expressionHandlers[node.type] : undefined;
  if (handler) handler(context, node);
}

const loadingName = /^(?:is)?(?:loading|pending|submitting|saving|deleting)$/i;
const buttonTags = new Set(["Button", "AlertDialogAction"]);

function hasLoadingIdentifier(node) {
  if (!node) return false;
  if (node.type === "Identifier") return loadingName.test(node.name);
  if (node.type === "MemberExpression" && node.property?.type === "Identifier") {
    return loadingName.test(node.property.name);
  }
  if (node.type === "UnaryExpression") return hasLoadingIdentifier(node.argument);
  if (node.type === "LogicalExpression") {
    return hasLoadingIdentifier(node.left) || hasLoadingIdentifier(node.right);
  }
  return false;
}

function isManualSpinnerElement(element) {
  const tag = element.openingElement.name?.name;
  if (typeof tag === "string" && /^Loader/i.test(tag)) return true;
  if (tag !== "HugeiconsIcon") return false;
  const iconAttr = element.openingElement.attributes.find(
    (attr) => attr.type === "JSXAttribute" && attr.name?.name === "icon",
  );
  const iconExpr =
    iconAttr?.value?.type === "JSXExpressionContainer" ? iconAttr.value.expression : undefined;
  return iconExpr?.type === "Identifier" && /^Loading/i.test(iconExpr.name);
}

function checkButtonChild(context, child) {
  if (child.type === "JSXExpressionContainer") {
    const expr = child.expression;
    if (expr.type === "ConditionalExpression" && hasLoadingIdentifier(expr.test)) {
      context.report({ node: expr, messageId: "manualButtonLoading" });
    }
    return;
  }
  if (child.type !== "JSXElement") return;
  if (isManualSpinnerElement(child)) {
    context.report({ node: child, messageId: "manualButtonLoading" });
    return;
  }
  for (const nested of child.children) checkButtonChild(context, nested);
}

function checkButtonLoading(context, node) {
  const tag = node.openingElement.name?.name;
  if (!buttonTags.has(tag)) return;

  const attrs = node.openingElement.attributes;
  const hasLoadingProp = attrs.some(
    (attr) => attr.type === "JSXAttribute" && attr.name?.name === "loading",
  );
  const disabledAttr = attrs.find(
    (attr) => attr.type === "JSXAttribute" && attr.name?.name === "disabled",
  );

  if (!hasLoadingProp && disabledAttr?.value?.type === "JSXExpressionContainer") {
    if (hasLoadingIdentifier(disabledAttr.value.expression)) {
      context.report({ node: disabledAttr, messageId: "manualButtonLoading" });
    }
  }

  for (const child of node.children) checkButtonChild(context, child);
}

export default {
  meta: {
    type: "problem",
    schema: [],
    messages: {
      craft: "{{message}}",
      emDash:
        'Avoid em dashes ("—") in UI copy. End the sentence with a period or use a comma instead.',
      manualButtonLoading:
        "Use the `loading` prop on <Button> instead of manually managing disabled state, spinner icons, or loading text.",
    },
  },
  create(context) {
    return {
      JSXElement(node) {
        checkButtonLoading(context, node);
      },
      JSXAttribute(node) {
        if (node.name?.name !== "className" || !node.value) return;
        if (node.value.type === "Literal" && typeof node.value.value === "string") {
          checkClassString(context, node.value, node.value.value);
        } else if (node.value.type === "JSXExpressionContainer") {
          inspectExpression(context, node.value.expression);
        }
      },
      CallExpression(node) {
        if (node.callee?.type !== "Identifier") return;
        if (node.callee.name !== "cva" && node.callee.name !== "cn") return;
        for (const arg of node.arguments) {
          inspectExpression(context, arg);
        }
      },
      JSXText(node) {
        const trimmed = node.value.trim();
        if (trimmed.length > 1 && trimmed.includes("—")) {
          context.report({ node, messageId: "emDash" });
        }
      },
    };
  },
};
