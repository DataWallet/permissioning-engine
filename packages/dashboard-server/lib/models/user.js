import bcrypt from 'bcrypt';
import {v4} from 'uuid';
import debug from 'debug';
import PouchDB from './custom-pouchdb';
import {leveldb} from '../config';

const log = debug('dashboard-server:models:user');

/**
 * @param {string} password
 * @returns {Promise<string>} derivedKey
 */
function saltPassword(password) {
  return new Promise((resolve, reject) => {
    bcrypt.hash(password, 12, (err, derivedKey) => {
      if (err) {
        reject(err);
      } else {
        resolve(derivedKey);
      }
    });
  });
}

/**
 * @param {string} derivedKey
 * @param {string} potentialPassword
 * @returns {Promise<boolean>} areIdenticalPasswords
 */
export function verifyPassword(derivedKey, potentialPassword) {
  return new Promise((resolve, reject) => {
    bcrypt.compare(
      potentialPassword,
      derivedKey,
      (err, areIdenticalPasswords) => {
        if (err) {
          reject(err);
        } else {
          resolve(areIdenticalPasswords);
        }
      },
    );
  });
}

const UsersDB = new PouchDB(`${leveldb.name}__users`);

const ready = UsersDB.createIndex({
  index: {
    fields: ['email'],
  },
});

export async function findUser(selector) {
  await ready;
  const {
    docs: [user],
  } = await UsersDB.find({selector});
  if (!user) {
    return null;
  }

  return user;
}

export async function addProviderInfo({email}, provider, providerInfo) {
  const user = await findUser({email});
  if (!user) {
    throw new Error(`User with email ${email} not found.`);
  }

  if (user[provider]) {
    // already linked?
    log('already linked?', JSON.stringify(user));
    return;
  }

  log({
    ...user,
    [provider]: providerInfo,
  });
  await UsersDB.put({
    ...user,
    [provider]: providerInfo,
  });
}

export async function createUser({email, password, companyId}) {
  if (!email) {
    throw new Error('`email` is mandatory');
  }
  if (!password) {
    throw new Error('`password` is mandatory');
  }
  if (!companyId) {
    throw new Error('`companyId` is mandatory');
  }
  if (await findUser({email})) {
    throw new Error(`User with email \`${email}\` already exists`);
  }

  await UsersDB.put({
    _id: v4(),
    email,
    password: await saltPassword(password),
    companyId,
  });
}
