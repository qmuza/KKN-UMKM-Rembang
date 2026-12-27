import { describe, expect, test } from "bun:test";

import uiCraft from "./ui-craft.js";

function runUiCraft(visit) {
  const reports = [];
  const visitors = uiCraft.create({
    report(entry) {
      reports.push(entry);
    },
  });
  visit(visitors);
  return reports;
}

describe("rembang/ui-craft", () => {
  test("flags banned utility classes in className and cn() calls", () => {
    const badClasses = [
      "transition-all duration-150",
      "scale-0 opacity-0",
      "ease-in duration-150",
      "font-extrabold",
      "animate-bounce",
      "min-h-screen",
      "cursor-pointer",
    ];

    for (const value of badClasses) {
      const reports = runUiCraft((v) => {
        v.JSXAttribute({
          name: { name: "className" },
          value: { type: "Literal", value },
        });
      });
      expect(reports.map((r) => r.messageId)).toEqual(["craft"]);
    }

    const cnReports = runUiCraft((v) => {
      v.CallExpression({
        callee: { type: "Identifier", name: "cn" },
        arguments: [{ type: "Literal", value: "h-screen" }],
      });
    });
    expect(cnReports.map((r) => r.messageId)).toEqual(["craft"]);
  });

  test("allows compliant utility classes", () => {
    const reports = runUiCraft((v) => {
      v.JSXAttribute({
        name: { name: "className" },
        value: {
          type: "Literal",
          value: "min-h-dvh transition-colors duration-150 ease-out font-semibold",
        },
      });
    });
    expect(reports).toHaveLength(0);
  });

  test("flags em dashes in UI copy but ignores single-character placeholders", () => {
    const flagged = runUiCraft((v) => {
      v.JSXText({ value: "Katalog UMKM — Desa Kemadu" });
    });
    expect(flagged.map((r) => r.messageId)).toEqual(["emDash"]);

    const single = runUiCraft((v) => {
      v.JSXText({ value: "—" });
    });
    expect(single).toHaveLength(0);
  });

  test("flags manual Button loading patterns and allows loading prop", () => {
    const manualDisabled = runUiCraft((v) => {
      v.JSXElement({
        openingElement: {
          name: { name: "Button" },
          attributes: [
            {
              type: "JSXAttribute",
              name: { name: "disabled" },
              value: {
                type: "JSXExpressionContainer",
                expression: { type: "Identifier", name: "isPending" },
              },
            },
          ],
        },
        children: [],
      });
    });
    expect(manualDisabled.map((r) => r.messageId)).toEqual(["manualButtonLoading"]);

    const manualText = runUiCraft((v) => {
      v.JSXElement({
        openingElement: { name: { name: "Button" }, attributes: [] },
        children: [
          {
            type: "JSXExpressionContainer",
            expression: {
              type: "ConditionalExpression",
              test: { type: "Identifier", name: "saving" },
            },
          },
        ],
      });
    });
    expect(manualText.map((r) => r.messageId)).toEqual(["manualButtonLoading"]);

    const compliant = runUiCraft((v) => {
      v.JSXElement({
        openingElement: {
          name: { name: "Button" },
          attributes: [{ type: "JSXAttribute", name: { name: "loading" } }],
        },
        children: [{ type: "JSXText", value: "Simpan" }],
      });
    });
    expect(compliant).toHaveLength(0);
  });
});
