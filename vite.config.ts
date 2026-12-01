// The shared config preset already registers TanStack Start, React, Tailwind CSS, tsconfig
// paths and the Nitro build target, so those plugins must not be added again here.
// Extra Vite options can be passed through defineConfig({ vite: { ... } }).
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Use src/server.ts (the SSR error wrapper) as the server entry.
    server: { entry: "server" },
  },
});
