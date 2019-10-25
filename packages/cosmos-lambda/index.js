const {migrateForAllCompanies} = require('esm')(module)('./migration');

exports.handler = migrateForAllCompanies;
