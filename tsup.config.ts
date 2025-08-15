import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/Modal.tsx'],
  format: ['esm', 'cjs'],
  dts: true,
  outDir: 'dist',
  clean: true,
  sourcemap: true,
})