import { defineConfig } from 'cypress';
import { readFileSync, existsSync } from 'fs';

function parseEnvFile(path) {
  if (!existsSync(path)) return {};
  return Object.fromEntries(
    readFileSync(path, 'utf-8')
      .split('\n')
      .filter(line => line && !line.startsWith('#') && line.includes('='))
      .map(line => {
        const [key, ...rest] = line.split('=');
        return [key.trim(), rest.join('=').trim()];
      })
  );
}

const env = { ...parseEnvFile('.env'), ...parseEnvFile('.env.local') };

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:5173',
    specPattern: 'cypress/e2e/**/*.cy.{js,jsx}',
    supportFile: 'cypress/support/e2e.js',
    env: {
      VITE_BASEURL_BACKEND: env.VITE_BASEURL_BACKEND,
    },
  },
});
