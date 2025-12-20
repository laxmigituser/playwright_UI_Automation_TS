const fs = require('fs');
const path = require('path');

/**
 * Backup script:
 * - Finds all test runs in test-output
 * - Renames index.html to Report-{timestamp}.html in place
 */

function getAllTestRuns() {
  const base = path.resolve('test-output');

  if (!fs.existsSync(base)) {
    console.log('test-output folder not found.');
    return [];
  }

  const runs = [];
  const dates = fs.readdirSync(base)
    .filter(n => fs.statSync(path.join(base, n)).isDirectory())
    .sort();

  for (const date of dates) {
    const timesPath = path.join(base, date);
    const times = fs.readdirSync(timesPath)
      .filter(n => fs.statSync(path.join(timesPath, n)).isDirectory())
      .sort();

    for (const time of times) {
      const runPath = path.join(base, date, time);
      const indexHtmlPath = path.join(runPath, 'html-report', 'index.html');

      if (fs.existsSync(indexHtmlPath)) {
        runs.push({
          date,
          time,
          runPath,
          indexHtmlPath
        });
      }
    }
  }

  return runs;
}

function renameIndexHtmlInPlace(runs) {
  if (runs.length === 0) {
    console.log('No test runs with index.html found.');
    process.exit(0);
  }

  console.log(`\nRenaming index.html files in test-output:\n`);

  runs.forEach((run, index) => {
    const safeTime = run.time.replace(/:/g, '-');
    const reportName = `Report-${run.date}-${safeTime}.html`;
    const reportPath = path.join(run.runPath, 'html-report', reportName);

    // Rename index.html to Report-{timestamp}.html in same location
    fs.renameSync(run.indexHtmlPath, reportPath);
    console.log(`  [${index + 1}/${runs.length}] Renamed: index.html → ${reportName}`);
  });

  console.log(`\n✓ All index.html files renamed in test-output\n`);
}

try {
  const allRuns = getAllTestRuns();
  renameIndexHtmlInPlace(allRuns);
} catch (error) {
  console.error('Error during rename:', error.message);
  process.exit(1);
}
