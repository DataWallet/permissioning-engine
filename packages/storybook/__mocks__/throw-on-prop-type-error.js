/* eslint-disable */
const originalConsoleError = console.error;

console.error = message => {
  if (/(Failed prop type)/.test(message)) {
    if (message.includes('[React Intl]')) {
      return;
    }
    if (message.includes('testId')) {
      return;
    }
    if (message.includes('in StoryRouter')) {
      // some proptyes related to storyrouter, we don't care
      return;
    }
    throw new Error(message);
  }
};
