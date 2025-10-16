import esbuild from "esbuild";
import sveltePlugin from "esbuild-svelte";
import { sveltePreprocess } from 'svelte-preprocess'

esbuild
  .build({
    entryPoints: ["app.js"],
    mainFields: ["svelte", "browser", "module", "main"],
    conditions: ["svelte", "browser"],
    bundle: true,
		minify: false,
    outfile: "out.js",
    plugins: [sveltePlugin({preprocess: sveltePreprocess()})],
    logLevel: "info",
  })
  .catch(() => process.exit(1));
