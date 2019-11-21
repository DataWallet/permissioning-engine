import {randomBytes, createHash} from 'crypto';

import * as bip39 from 'bip39';
import * as bip32 from 'bip32';
import * as bech32 from 'bech32';
import * as secp256k1 from 'secp256k1';
import * as CryptoJS from 'crypto-js';

const hdPathAtom = `m/44'/118'/0'/0/0`; // key controlling ATOM allocation

// /**
//  * @param {string} str the string to encode
//  */
// function sha256(str) {
//   return createHash('sha256')
//     .update(Buffer.from(str))
//     .digest();
// }

function deriveMasterKey(mnemonic) {
  // throws if mnemonic is invalid
  bip39.validateMnemonic(mnemonic);

  const seed = bip39.mnemonicToSeedSync(mnemonic);
  const masterKey = bip32.fromSeed(seed);
  return masterKey;
}

function deriveKeypair(masterKey) {
  const cosmosHD = masterKey.derivePath(hdPathAtom);
  const {privateKey} = cosmosHD;
  const publicKey = secp256k1.publicKeyCreate(privateKey, true);

  return {
    privateKey,
    publicKey,
  };
}

// converts a string to a bech32 version of that string which shows a type and has a checksum
function bech32ify(address, prefix) {
  const words = bech32.toWords(Buffer.from(address, 'hex'));
  return bech32.encode(prefix, words);
}

// NOTE: this only works with a compressed public key (33 bytes)
export function getCosmosAddress(publicKey) {
  const message = CryptoJS.enc.Hex.parse(publicKey.toString('hex'));
  const address = CryptoJS.RIPEMD160(CryptoJS.SHA256(message)).toString();
  const cosmosAddress = bech32ify(address, `cosmos`);

  return cosmosAddress;
}

export function getNewWalletFromSeed(mnemonic) {
  const masterKey = deriveMasterKey(mnemonic);
  const {privateKey, publicKey} = deriveKeypair(masterKey);
  const cosmosAddress = getCosmosAddress(publicKey);
  return {
    privateKey: privateKey.toString('hex'),
    publicKey: publicKey.toString('hex'),
    cosmosAddress,
  };
}

export function getSeed(randomBytesFunc = randomBytes) {
  const entropy = randomBytesFunc(32);
  if (entropy.length !== 32) throw Error(`Entropy has incorrect length`);
  const mnemonic = bip39.entropyToMnemonic(entropy.toString('hex'));

  return mnemonic;
}

export function getNewWallet(randomBytesFunc = randomBytes) {
  const mnemonic = getSeed(randomBytesFunc);
  return getNewWalletFromSeed(mnemonic);
}

// produces the signature for a message (returns Buffer)
export function signWithPrivateKey(signMessage, privateKey) {
  const signMessageString =
    typeof signMessage === 'string' ? signMessage : JSON.stringify(signMessage);
  const signHash = Buffer.from(
    CryptoJS.SHA256(signMessageString).toString(),
    `hex`,
  );
  const {signature} = secp256k1.sign(signHash, privateKey);

  return signature;
}
