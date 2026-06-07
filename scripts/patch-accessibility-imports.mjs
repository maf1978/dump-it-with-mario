import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const patches = [
  {
    file: join("node_modules", "aria-query", "lib", "index.js"),
    imports: ["ariaPropsMap", "domMap", "rolesMap", "elementRoleMap", "roleElementMap"],
  },
  {
    file: join("node_modules", "axobject-query", "lib", "index.js"),
    imports: ["AXObjectElementMap", "AXObjectRoleMap", "AXObjectsMap", "elementAXObjectMap"],
  },
];

for (const patch of patches) {
  if (!existsSync(patch.file)) continue;

  let source = readFileSync(patch.file, "utf8");

  for (const importName of patch.imports) {
    source = source.replaceAll(`require("./${importName}")`, `require("./${importName}.js")`);
  }

  writeFileSync(patch.file, source);
}

const toolbarPlugin = join("node_modules", "astro", "dist", "toolbar", "vite-plugin-dev-toolbar.js");

if (existsSync(toolbarPlugin)) {
  const source = readFileSync(toolbarPlugin, "utf8").replace(
    'include: ["astro > aria-query", "astro > axobject-query"]',
    "include: []"
  );

  writeFileSync(toolbarPlugin, source);
}
