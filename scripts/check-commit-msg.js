import git from 'simple-git/promise';
import chalk from 'chalk';
import {readdirSync, writeFileSync} from 'fs';
import {sync as parseCommit} from 'conventional-commits-parser';
import {join} from 'path';

const stdin = process.openStdin();

let data = '';
stdin.on('data', chunk => {
  data += chunk;
});

stdin.on('end', () => {
  main(data, process.argv[2])
    .then(() => {
      console.log(`  ${chalk.green('✔')} Commit message checks\n`);
      process.exit(0);
    })
    .catch(err => {
      console.log(`  ${chalk.red('❌')} Commit message checks`);
      console.error(`\n${err.message}\n`);
      process.exit(1);
    });
});

const BASENAME_RE = /^packages\/(.+?)\/.+$/;
function fixMessage({commitMsg, fileNames}) {
  const modifiedDirs = new Set();
  for (const fileName of fileNames) {
    const match = fileName.match(BASENAME_RE);
    if (!match) {
      return `[*] ${commitMsg}`;
    }
    modifiedDirs.add(match[1]);
  }
  if (modifiedDirs.size && modifiedDirs.size <= 2) {
    return `[${[...modifiedDirs].join('+')}] ${commitMsg}`;
  }
  return `[*] ${commitMsg}`;
}

const TYPES = [
  'fix',
  'feat',
  'chore',
  'build',
  'test',
  'style',
  'docs',
  'perf',
  'refactor',
];

const PACKAGES = readdirSync(join(__dirname, '../packages'))
  .filter(x => x.toLowerCase() !== '.ds_store')
  .concat(['*']);

function verifyHeaderParts({scope, type}) {
  if (!PACKAGES.includes(scope)) {
    if (scope.includes('+')) {
      scope.split('+').forEach(x => {
        verifyHeaderParts({scope: x, type});
      });
    } else {
      throw new Error(
        `Commit ${chalk.bold('<scope>')} must be one of:\n${chalk.italic(
          PACKAGES.join(', '),
        )}`,
      );
    }
  }

  if (!TYPES.includes(type)) {
    throw new Error(
      `Commit ${chalk.bold('<type>')} must be one of:\n${chalk.italic(
        TYPES.join(', '),
      )}`,
    );
  }
}

async function main(commitMsg, commitFilePath) {
  const withoutScopePattern = /^(\w*)(?:\(.+\))?: (.*)$/;
  let [firstLine, ...lines] = commitMsg.split('\n');
  let fullMessage = commitMsg;

  // If commit wasn't prefixed by [<scope>]
  const shouldModifyGitFile = withoutScopePattern.test(firstLine);
  if (shouldModifyGitFile) {
    const context = git('.');
    const {staged, created, deleted} = await context.status();
    const fileNames = [...staged, ...created, ...deleted];
    firstLine = fixMessage({commitMsg: firstLine, fileNames});
    fullMessage = [firstLine].concat(lines).join('\n');
  }

  // Get header commit pattern from @semantic-release config file
  const releaseConfig = require('../release.config');
  const [, {parserOpts}] = releaseConfig.plugins.find(
    ([name]) => name === '@semantic-release/commit-analyzer',
  );
  const commit = parseCommit(fullMessage, parserOpts);

  if (commit.type || commit.scope) {
    // If the commit message types and scopes are acceptable
    verifyHeaderParts(commit);
  } else if (!commit.merge || !commit.revert) {
    throw new Error(
      'Commit header must either be a merge/revert or match the format: <type>: subject',
    );
  }

  // Modifiy the gitfile, usually (.git/COMMIT_EDITMSG)
  if (shouldModifyGitFile) {
    writeFileSync(commitFilePath, fullMessage);
  }
}
