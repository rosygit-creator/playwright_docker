import { defineConfig, devices } from '@playwright/test';

// toLocaleString() → your local timezone
// UTC
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');

export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter:[
    ['list'],
    ['json', { outputFile: 'playwright-results.json' }],
    // ['allure-playwright'],
    ['html', 
      // to keep reports in same  folder in each run
      {outputFolder: process.env.REPORT_DIR || 'playwright-report',
      // { outputFolder: `playwright-report/report-${timestamp}`, 
      // to keep reports in different folder in each run
      // { outputFolder: `playwright-report-${timestamp}`, 
      open: 'never',  // working
      preserveOutput: 'never',
      // clean: true  # to delete previous report, not working
      }
    ]
  ],
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',



    /* Base URL to use in actions like `await page.goto('')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    // trace: 'on-first-retry',

    // storage state
    // storageState: "test_data/user.json",
  },
  // this is only to store screenshot, video, trace for test failures
  outputDir: 'test-results',

  /* Configure projects for major browsers */
  projects: [
    // works
    // {
    //   name:'setup',
    //   // testMatch:/.*\.setup\.ts/,
    //   testMatch:['global.setup.ts'],
    //   use: { ...devices['Desktop Chrome'], storageState: undefined },
    //   teardown:'teardown',
    // },

// Teardown project -works
    // {
    //   name: 'teardown',
    //   testMatch: ['global.teardown.ts'], // Run the teardown file
    // },
    
    // works
    // {
    //   name: 'chromium',
    
    //   use: { ...devices['Desktop Chrome'], storageState: 'tests/.auth/user.json' },
    //   dependencies:['setup'],
    // },



    // works
    
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },


});