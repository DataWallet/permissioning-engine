import initStoryshots, {
  multiSnapshotWithOptions,
} from '@storybook/addon-storyshots';

import './__mocks__/react-dom';

initStoryshots({
  storyNameRegex: /^(?!!)/,
  test: multiSnapshotWithOptions({}),
});
