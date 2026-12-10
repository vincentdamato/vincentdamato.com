// GitHub Pages serves plain files, so a direct visit to /explore would 404.
// After the build, copy the app shell to each route and to 404.html so every link loads the app.
import { copyFileSync, mkdirSync } from "node:fs";

const ROUTES = ["explore"];
const dist = new URL("../dist/", import.meta.url);
const shell = new URL("index.html", dist);

for (const route of ROUTES) {
  const dir = new URL(`${route}/`, dist);
  mkdirSync(dir, { recursive: true });
  copyFileSync(shell, new URL("index.html", dir));
}
copyFileSync(shell, new URL("404.html", dist));
console.log(`App shell copied to ${ROUTES.map((r) => `/${r}`).join(", ")} and 404.html`);
