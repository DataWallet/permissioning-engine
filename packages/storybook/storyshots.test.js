import initStoryshots from '@storybook/addon-storyshots';

import './__mocks__/react-dom';

initStoryshots({
  storyNameRegex: /^(?!!)/,
});
