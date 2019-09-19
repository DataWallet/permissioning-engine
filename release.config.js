/* eslint-disable */

const {readdirSync} = require('fs');
const {join} = require('path');

const packageJsons = readdirSync(join(__dirname, 'packages'))
  .filter(x => x.toLowerCase() !== '.ds_store')
  .map(directory => {
    return join('.', 'packages', directory, 'package.json');
  });

module.exports = {
  plugins: [
    [
      '@semantic-release/commit-analyzer',
      {
        preset: 'angular',
        parserOpts: {
          headerPattern: /^\[(.+)\] (\w*)(?:\(.+\))?: (.*)$/,
          headerCorrespondence: ['scope', 'type', 'subject'],
        },
      },
    ],
    [
      '@semantic-release/release-notes-generator',
      {
        writerOpts: {
          groupBy: 'scope',
          commitGroupsSort: ['scope', 'type'],
        },
      },
    ],
    '@semantic-release/changelog',
    [
      '@semantic-release/npm',
      {
        npmPublish: false,
      },
    ],
    [
      '@semantic-release/git',
      {
        assets: ['CHANGELOG.md', 'package.json', 'yarn.lock'].concat(
          packageJsons,
        ),
        message:
          '[*] chore(release): ${nextRelease.version}\n\n${nextRelease.notes}',
      },
    ],
  ],
  ci: false,
};
