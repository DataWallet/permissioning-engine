import {SHA512, enc} from 'crypto-js';

const MB = 1024 * 1024;
const CHUNK_SIZE = 32 * MB;

/**
 *
 * @param {string} imageUrl
 * @param {File} localFile
 */
export async function identicalImages(imageUrl, localFile) {
  const url = new URL(imageUrl);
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

  return SHA512(ab).toString(enc.Hex);
}
