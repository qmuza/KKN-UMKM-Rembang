import { relative, sep } from "node:path";

const root = new URL("../src/", import.meta.url).pathname;

/** The linted file's path below src/, with forward slashes. */
export function sourcePath(context) {
  return relative(root, context.filename).split(sep).join("/");
}
