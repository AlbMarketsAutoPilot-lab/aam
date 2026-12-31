import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

/** One file per grade for the chapters' texts, instead of 2,322 small ones. */
const mathChunks = (id: string) => { const m = /data[\\/]math[\\/](\w+)[\\/][^\\/]+\.json$/.exec(id); return m ? `math-${m[1]}` : undefined; };

/** Number chapters make their own questions, so the published app leaves out their written set 1 (the tests keep it). */
const noSets = (): Plugin => ({
  name: "no-written-sets",
  apply: "build",
  enforce: "pre",
  transform(code, id) {
    if (!mathChunks(id)) return;
    const { sets, us, ...ch } = JSON.parse(code);
    if (ch.kind !== "number") return;
    return { code: JSON.stringify(us ? { ...ch, us: { intro: us.intro } } : ch), map: null };
  },
});

export default defineConfig({
  // Relative asset paths, so the build works on the web and inside the Android and Windows apps.
  base: "./",
  plugins: [noSets()],
  build: { assetsInlineLimit: (file) => (file.endsWith(".mp3") ? false : undefined), rollupOptions: { output: { manualChunks: mathChunks } } },
  test: {
    include: ["test/**/*.test.ts"],
    setupFiles: ["test/setup-math.ts"], // every grade's chapters loaded before the tests
  },
});
