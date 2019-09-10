const MB = 1024 * 1024;
const CHUNK_SIZE = 32 * MB;

/**
 *
 * @param {string} imageUrl
 * @param {File} localFile
 */
// eslint-disable-next-line import/prefer-default-export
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
