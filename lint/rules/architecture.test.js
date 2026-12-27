import { describe, expect, test } from "bun:test";
import { resolve } from "node:path";

import componentFile from "./component-file.js";
import fileStructure from "./file-structure.js";
import importBoundaries from "./import-boundaries.js";
import procedure from "./procedure.js";
import serverModule from "./server-module.js";

const srcRoot = resolve(import.meta.dirname, "../../src");

function runRule(rule, relPath, visit) {
  const reports = [];
  const context = {
    filename: resolve(srcRoot, relPath),
    report(entry) {
      reports.push(entry);
    },
  };
  const visitors = rule.create(context);
  visit(visitors);
  return reports;
}

describe("rembang/file-structure", () => {
  test("accepts valid route, feature, component, and lib paths", () => {
    const valid = [
      "app/page.tsx",
      "app/umkm/[slug]/page.tsx",
      "app/sitemap.ts",
      "features/umkm/queries.ts",
      "features/umkm/components/umkm-card.tsx",
      "features/umkm/lib/search.test.ts",
      "components/site-header.tsx",
      "components/ui/button.tsx",
      "rpc/router.ts",
      "lib/request-origin.ts",
    ];
    for (const path of valid) {
      const reports = runRule(fileStructure, path, (v) => v.Program({ type: "Program" }));
      expect(reports).toHaveLength(0);
    }
  });

  test("rejects misplaced files", () => {
    const invalid = [
      "app/components/helper.tsx",
      "features/umkm/utils.ts",
      "features/umkm/components/UmkmCard.tsx",
    ];
    for (const path of invalid) {
      const reports = runRule(fileStructure, path, (v) => v.Program({ type: "Program" }));
      expect(reports.map((r) => r.messageId)).toEqual(["misplaced"]);
    }
  });
});

describe("rembang/component-file", () => {
  test("requires a single value export matching PascalCase filename", () => {
    const ok = runRule(componentFile, "components/site-header.tsx", (v) => {
      v.ExportNamedDeclaration({
        exportKind: "value",
        declaration: { type: "FunctionDeclaration", id: { name: "SiteHeader" } },
      });
      v["Program:exit"]({ type: "Program" });
    });
    expect(ok).toHaveLength(0);

    const extraAndMissing = runRule(componentFile, "components/site-header.tsx", (v) => {
      v.ExportNamedDeclaration({
        exportKind: "value",
        declaration: { type: "FunctionDeclaration", id: { name: "OtherComponent" } },
      });
      v["Program:exit"]({ type: "Program" });
    });
    expect(extraAndMissing.map((r) => r.messageId)).toEqual(["single", "missing"]);
  });

  test("ignores type-only exports", () => {
    const reports = runRule(componentFile, "components/site-header.tsx", (v) => {
      v.ExportNamedDeclaration({ exportKind: "type", specifiers: [] });
      v.ExportNamedDeclaration({
        exportKind: "value",
        declaration: { type: "FunctionDeclaration", id: { name: "SiteHeader" } },
      });
      v["Program:exit"]({ type: "Program" });
    });
    expect(reports).toHaveLength(0);
  });
});

describe("rembang/import-boundaries", () => {
  test("rejects relative imports and cross-feature imports", () => {
    const rel = runRule(importBoundaries, "features/umkm/lib/search.ts", (v) => {
      v.ImportDeclaration({ source: { value: "./catalog" } });
    });
    expect(rel.map((r) => r.messageId)).toEqual(["alias"]);

    const cross = runRule(importBoundaries, "features/umkm/lib/search.ts", (v) => {
      v.ImportDeclaration({ source: { value: "@/features/home/components/hero-section" } });
    });
    expect(cross.map((r) => r.messageId)).toEqual(["boundary"]);
  });

  test("restricts database client imports to allowed server modules", () => {
    const denied = runRule(importBoundaries, "features/umkm/procedures.ts", (v) => {
      v.ImportDeclaration({ source: { value: "@/lib/supabase/server" } });
    });
    expect(denied.map((r) => r.messageId)).toEqual(["database"]);

    const allowed = runRule(importBoundaries, "features/umkm/queries.ts", (v) => {
      v.ImportDeclaration({ source: { value: "@/lib/supabase/server" } });
    });
    expect(allowed).toHaveLength(0);
  });

  test("allows features to import auth/queries and their own feature files", () => {
    const reports = runRule(importBoundaries, "features/umkm/queries.ts", (v) => {
      v.ImportDeclaration({ source: { value: "@/features/auth/queries" } });
      v.ImportDeclaration({ source: { value: "@/features/umkm/schema" } });
    });
    expect(reports).toHaveLength(0);
  });
});

function builderChain(name) {
  return {
    type: "CallExpression",
    callee: {
      type: "MemberExpression",
      object: { type: "Identifier", name },
    },
  };
}

describe("rembang/procedure", () => {
  test("enforces procedure naming and adminProcedure builder", () => {
    const ok = runRule(procedure, "features/umkm/procedures.ts", (v) => {
      v.ExportNamedDeclaration({
        declaration: {
          type: "VariableDeclaration",
          declarations: [{ id: { name: "createUmkm" }, init: builderChain("adminProcedure") }],
        },
      });
    });
    expect(ok).toHaveLength(0);

    const bad = runRule(procedure, "features/umkm/procedures.ts", (v) => {
      v.ExportNamedDeclaration({
        declaration: {
          type: "VariableDeclaration",
          declarations: [{ id: { name: "saveThing" }, init: builderChain("publicProcedure") }],
        },
      });
    });
    expect(bad.map((r) => r.messageId)).toEqual(["name", "builder"]);
  });

  test("allows publicProcedure in auth feature with Session resource name", () => {
    const ok = runRule(procedure, "features/auth/procedures.ts", (v) => {
      v.ExportNamedDeclaration({
        declaration: {
          type: "VariableDeclaration",
          declarations: [{ id: { name: "createSession" }, init: builderChain("publicProcedure") }],
        },
      });
    });
    expect(ok).toHaveLength(0);
  });
});

describe("rembang/server-module", () => {
  test("requires server-only import in queries.ts", () => {
    const ok = runRule(serverModule, "features/umkm/queries.ts", (v) => {
      v.Program({
        body: [{ type: "ImportDeclaration", source: { value: "server-only" } }],
      });
    });
    expect(ok).toHaveLength(0);

    const missing = runRule(serverModule, "features/umkm/queries.ts", (v) => {
      v.Program({ body: [] });
    });
    expect(missing.map((r) => r.messageId)).toEqual(["serverOnly"]);
  });
});
