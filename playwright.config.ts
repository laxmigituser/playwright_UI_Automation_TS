import dotenv from 'dotenv';
dotenv.config({ path: './config.env' }); // or .env, depending on your file name

import { defineConfig, devices } from '@playwright/test';
import path from 'path';


// Generate timestamped folder for per-run backups
const currdate = new Date().toISOString().split('T')[0];
const now = new Date();
const time = [
  now.getHours().toString().padStart(2, '0'),
  now.getMinutes().toString().padStart(2, '0'),
  now.getSeconds().toString().padStart(2, '0')
].join('-');

const runFolder = path.join('test-output', currdate, time);

export default defineConfig({
  testDir: './tests',
  fullyParallel: false, //disable tests inside files for parallel run, only individual test files will run in parallel
  timeout: 30 * 1000, // Maximum time one test can run for
  expect: {
    timeout: 5000 //Maximum time expect() should wait for the condition to be met.
  },
  forbidOnly: !!process.env.CI, /* Fail the build on CI if you accidentally left test.only in the source code. */
  retries: process.env.CI ? 1 : 1,/* Retry 3 times on CI else 2 times */
  //process.env.CI reads the data (true/false) from .env file present in root directory
  workers: 3, /* number of threads for parallel tests . */
  reporter: [['html', { outputFolder: path.join(runFolder, 'html-report'), open: 'never' }]],
  outputDir: path.join(runFolder, 'playwright-results'),
  
  use: {  /* Shared settings for all the projects below. */
    headless: false,
    screenshot: "only-on-failure",
    video: "off",
    trace: "retain-on-failure",
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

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
