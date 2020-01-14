// we need to merge the coverage reports before we send them
// to coveralls

const path = require('path');
const {spawnSync, execSync} = require('child_process');

const rimraf = require('rimraf');
const makeDir = require('make-dir');
const glob = require('glob');

process.chdir(path.join(__dirname, '..'));
rimraf.sync('.nyc_output');
makeDir.sync('.nyc_output');

const scopes = glob.sync('packages/*/__tests__').map(p => {
  const [_, packageName] = p.split(path.sep);
  return `--scope=@datawallet/${packageName}`;
});

// build .nyc_output for every package
const {
  status: reportStatus,
  stderr: reportStderr,
  stdout: reportStdout,
} = spawnSync(
  'yarn',
  ['lerna', 'exec', ...scopes, '--stream', 'yarn', 'nyc', 'ava'],
  {stdio: [0, 1, 2]},
);
if (reportStatus !== 0) {
  reportStdout && console.log(reportStdout.toString());
  console.error(reportStderr.toString());
  process.exit(reportStatus);
}

glob.sync('packages/*/.nyc_output').forEach(nycOutput => {
  const cwd = path.dirname(nycOutput);
  const {status: mergeStatus, stderr: mergeStderr} = spawnSync(
    'yarn',
    [
      'nyc',
      'merge',
      '.nyc_output',
      path.join(__dirname, '..', '.nyc_output', path.basename(cwd) + '.json'),
    ],
    {
      encoding: 'utf8',
      shell: true,
      cwd,
    },
  );
  if (mergeStatus !== 0) {
    console.error(mergeStderr.toString());
    process.exit(mergeStatus);
  }
});

execSync('yarn --silent nyc report --reporter=text-lcov > lcov.info');
