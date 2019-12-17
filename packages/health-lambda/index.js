const handler = require('esm')(module)('./lib');

exports.handler = () => handler.default();
