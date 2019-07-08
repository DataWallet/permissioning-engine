import {addParameters, configure} from '@storybook/react';
import {INITIAL_VIEWPORTS} from '@storybook/react';

const viewports = {
  ...INITIAL_VIEWPORTS,
};

addParameters({
  viewport: {viewports: INITIAL_VIEWPORTS},
});

function loadStories() {
  require('../stories/index.js');
}

configure(loadStories, module);
