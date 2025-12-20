const fs = require('fs');
const path = require('path');

/**
 * Report script:
 * - Generates HTML report from latest test run
 * - Keeps index.html for Jenkins compatibility
 */

function getLatestTestRun() {
  const base = path.resolve('test-output');

  if (!fs.existsSync(base)) {
    console.log('test-output folder not found.');
    return null;
  }

  const dates = fs.readdirSync(base)
    .filter(n => fs.statSync(path.join(base, n)).isDirectory())
    .sort();

  if (dates.length === 0) return null;

  const latestDate = dates[dates.length - 1];
  const timesPath = path.join(base, latestDate);
  const times = fs.readdirSync(timesPath)
    .filter(n => fs.statSync(path.join(timesPath, n)).isDirectory())
    .sort();

  if (times.length === 0) return null;

  const latestTime = times[times.length - 1];
  const runPath = path.join(base, latestDate, latestTime);
  const indexHtmlPath = path.join(runPath, 'html-report', 'index.html');

  if (fs.existsSync(indexHtmlPath)) {
    return { latestDate, latestTime, runPath, indexHtmlPath };
  }

  return null;
}

function copyReportToRoot(run) {
  if (!run) {
    console.log('No test run found to copy.');
    process.exit(0);
  }

  const targetDir = path.resolve('playwright-report');
  const targetPath = path.join(targetDir, 'index.html');

  // Ensure target directory exists
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // Copy index.html to playwright-report/index.html
  fs.copyFileSync(run.indexHtmlPath, targetPath);
  console.log(`\n✓ Report copied to playwright-report/index.html`);
  console.log(`  From: ${run.indexHtmlPath}\n`);
}

try {
  const latestRun = getLatestTestRun();
  copyReportToRoot(latestRun);
} catch (error) {
  console.error('Error generating report:', error.message);
  process.exit(1);
}
