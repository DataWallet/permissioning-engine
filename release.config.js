/* eslint-disable */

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
        assets: [
          'CHANGELOG.md',
          'package.json',
          'yarn.lock',
          './packages/cosmos-api/package.json',
          './packages/dashboard/package.json',
          './packages/forms/package.json',
          './packages/intl/package.json',
          './packages/permission-settings/package.json',
          './packages/permissioning-cosmos-sdk/package.json',
          './packages/permissioning-engine-sdk/package.json',
          './packages/server/package.json',
          './packages/storybook/package.json',
          './packages/ui/package.json',
        ],
        message:
          '[*] chore(release): ${nextRelease.version}\n\n${nextRelease.notes}',
      },
    ],
  ],
  ci: false,
};
