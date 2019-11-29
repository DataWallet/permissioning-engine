import toHex from './array-buffer-to-hex';

const MB = 1024 * 1024;
const CHUNK_SIZE = 32 * MB;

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
  const fromUrl = await fetch(imageUrl).then(x => x.blob());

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
  const ab = await fileToBuffer(file);
  const hashBuffer = await crypto.subtle.digest('SHA-512', ab);
  return toHex(hashBuffer);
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
