import { defineConfig } from "tsdown";
import solid from "unplugin-solid/rolldown";

export default defineConfig([
  {
    entry: ["./src/index.tsx"],
    minify: true,
    platform: "neutral",
    plugins: [solid()],
  },
]);
