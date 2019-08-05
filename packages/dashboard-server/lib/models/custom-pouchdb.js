import PouchDB from 'pouchdb-core';

import level from 'pouchdb-adapter-leveldb';
import mapreduce from 'pouchdb-mapreduce';
import find from 'pouchdb-find';

PouchDB.plugin(level)
  .plugin(find)
  .plugin(mapreduce);

export default PouchDB;
