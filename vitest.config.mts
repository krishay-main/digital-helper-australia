import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    // Use this repo's copy of the CountryPack contract, so the checks here never need the app's repo.
    alias: { '@digital-helper/core': fileURLToPath(new URL('./contract/countryPack.ts', import.meta.url)) },
  },
});
