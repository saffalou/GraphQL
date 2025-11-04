import { defineConfig } from '@playwright/test';

export default defineConfig({
    testDir: './tests',
    retries: 0,
    use: {
        // We’re primarily using the request fixture in Stage 1–3,
        // so no browser options are needed here.
    },
    reporter: [['list'], ['html', { outputFolder: 'playwright-report', open: 'never' }]]
});
