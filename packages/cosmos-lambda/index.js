const {continueMigration} = require('esm')(module)('./migration');

module.exports.handler = continueMigration;
