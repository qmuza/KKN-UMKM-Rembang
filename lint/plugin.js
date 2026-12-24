import componentFile from "./rules/component-file.js";
import fileStructure from "./rules/file-structure.js";
import importBoundaries from "./rules/import-boundaries.js";
import procedure from "./rules/procedure.js";
import serverModule from "./rules/server-module.js";
import uiCraft from "./rules/ui-craft.js";

export default {
  meta: { name: "rembang" },
  rules: {
    "component-file": componentFile,
    "file-structure": fileStructure,
    "import-boundaries": importBoundaries,
    procedure,
    "server-module": serverModule,
    "ui-craft": uiCraft,
  },
};
