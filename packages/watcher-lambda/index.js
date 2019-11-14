const watcher = require('esm')(module)('./lib');

exports.handler = () => watcher.default();
