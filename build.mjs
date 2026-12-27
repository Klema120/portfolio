import { build } from "esbuild";
import { cpSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve, join } from "node:path";
const out = resolve(process.argv[2] || "dist");
mkdirSync(out, { recursive: true });
cpSync("public", out, { recursive: true });
await build({
  entryPoints: ["src/app.jsx"],
  bundle: true,
  format: "iife",
  jsx: "automatic",
  outfile: join(out, "app.js"),
  minify: true,
  target: "es2022",
  legalComments: "eof",
  define: { "process.env.NODE_ENV": '"production"' },
});
writeFileSync(
  join(out, "style.css"),
  ["style", "pages", "showcase"]
    .map((file) => readFileSync("src/" + file + ".css", "utf8"))
    .join("\n"),
);
