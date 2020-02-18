import {DASHBOARD_FRONT_END_URL} from '@datawallet/constants/urls';
import {SHA512, enc, lib} from 'crypto-js';

const MB = 1024 * 1024;
const CHUNK_SIZE = 32 * MB;

/**
 * NOTE: this is explained here
 * https://stackoverflow.com/questions/33914764/how-to-read-a-binary-file-with-filereader-in-order-to-hash-it-with-sha-256-in-cr/33918579#33918579
 * @param {ArrayBuffer} ab
 */
function arrayBufferToWordArray(ab) {
  const i8a = new Uint8Array(ab);
  const a = [];
  for (let i = 0; i < i8a.length; i += 4) {
    a.push(
      // eslint-disable-next-line no-bitwise
      (i8a[i] << 24) | (i8a[i + 1] << 16) | (i8a[i + 2] << 8) | i8a[i + 3],
    );
  }
  return lib.WordArray.create(a, i8a.length);
}

/**
 *
 * @param {File} file
 */
export async function fileToBuffer(file) {
  const reader = new FileReader();
  const ab = await new Promise(resolve => {
    reader.onloadend = () => {
      resolve(Buffer.from(reader.result));
    };
    reader.readAsArrayBuffer(file);
  });

  return ab;
}

/**
 *
 * @param {string} imageUrl
 * @param {File} localFile
 */
export async function identicalImages(imageUrl, localFile) {
  let url;
  try {
    url = new URL(imageUrl);
  } catch (e) {
    url = new URL(DASHBOARD_FRONT_END_URL + imageUrl); // TODO: why???
  }

  url.searchParams.append('_cb', `${Date.now()}`); // cache-buster
  const fromUrl = await fetch(url.href).then(x => x.blob());

  if (fromUrl.size !== localFile.size) {
    return false;
  }

  for (let i = 0; i < localFile.size; i += CHUNK_SIZE) {
    const end =
      i + CHUNK_SIZE > localFile.size ? localFile.size - i : CHUNK_SIZE;

    const localChunk = localFile.slice(i, end);
    const chunkFromUrl = fromUrl.slice(i, end);

    for (let j = 0; j < localChunk.size; j += 1) {
      if (localChunk[j] !== chunkFromUrl[j]) {
        return false;
      }
    }
  }

  return true;
}

/**
 *
 * @param {File} file
 */
export async function getSHA512(file) {
  const reader = new FileReader();
  const ab = await new Promise(resolve => {
    reader.onloadend = () => {
      resolve(reader.result);
    };
    reader.readAsArrayBuffer(file);
  });

  const wa = arrayBufferToWordArray(ab);
  return SHA512(wa).toString(enc.Hex);
}

/**
 * @param {Blob} blob
 */
export async function downloadBlob(blob, fileName) {
  const temp = document.createElement('a');
  temp.setAttribute('style', 'display: none !important;');
  document.body.appendChild(temp);
  const url = window.URL.createObjectURL(blob);
  temp.setAttribute('href', url);
  temp.setAttribute('download', fileName);
  temp.click();

  window.URL.revokeObjectURL(url);
  document.body.removeChild(temp);
}
