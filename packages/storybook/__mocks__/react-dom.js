/* eslint-env jest */
const React = require('react');

const MockObject = {
  createPortal: function mockCreatePortal(element, target) {
    return (
      <div>
        <div id="content">{element}</div>
        <div id="target" data-target-tag-name={target.tagName} />
      </div>
    );
  },
};

module.exports = jest.mock('react-dom', () => ({
  ...jest.requireActual('react-dom'),
  ...MockObject,
}));
