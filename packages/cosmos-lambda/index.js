import {continueMigration} from './migration';

// module.exports.handler = () => migration.continueMigration();

const main = async () => {
  await continueMigration();
};

main();
