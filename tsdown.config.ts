import { defineConfig } from 'tsdown';
import { fileURLToPath } from 'node:url';

const shim = (name: string) =>
  fileURLToPath(new URL(`src/shims/${name}.browser.ts`, import.meta.url));

const shared = {
  clean: true,
  sourcemap: true,
  target: 'es2022',
  outDir: 'dist',
} as const;

export default defineConfig([
  {
    ...shared,
    entry: { index: 'src/index.ts' },
    format: ['esm', 'cjs'],
    platform: 'node',
    dts: true,
    outExtensions: ({ format }) => ({
      js: format === 'es' ? '.js' : '.cjs',
      dts: format === 'es' ? '.d.ts' : '.d.cts',
    }),
  },
  {
    ...shared,
    clean: false,
    entry: { 'index.browser': 'src/index.ts' },
    format: ['esm'],
    platform: 'browser',
    dts: false,
    alias: {
      'node:fs': shim('fs'),
      'node:path': shim('path'),
      'node:child_process': shim('child_process'),
      'node:string_decoder': shim('string_decoder'),
    },
    outExtensions: () => ({ js: '.js' }),
  },
]);
