import { defineConfig } from "vitest/config";
import { resolve } from "node:path";
import { BaseSequencer, type TestSpecification } from "vitest/node";

// Orden determinista por nombre de archivo (01-…, 02-…): las pruebas construyen un escenario acumulativo.
class ByName extends BaseSequencer {
  async sort(files: TestSpecification[]) { return [...files].sort((a, b) => a.moduleId.localeCompare(b.moduleId)); }
}

// Pruebas contra el stack local (PostgreSQL + Auth + PostgREST). Requiere `npm run stack:start`.
export default defineConfig({
  resolve: { alias: { "@": resolve(import.meta.dirname, "src"), "server-only": resolve(import.meta.dirname, "tests/stubs/server-only.ts") } },
  test: {
    include: ["tests/integration/**/*.test.ts"], environment: "node",
    globalSetup: ["tests/integration/global-setup.ts"],
    fileParallelism: false, sequence: { concurrent: false, sequencer: ByName }, testTimeout: 60_000, hookTimeout: 120_000,
  },
});
