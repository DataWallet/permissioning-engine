/* eslint-disable no-plusplus */
const PRE_COMPUTED_BYTE_TO_HEX = [];

for (let n = 0; n <= 0xff; ++n) {
  const hexOctet = n.toString(16).padStart(2, '0');
  PRE_COMPUTED_BYTE_TO_HEX.push(hexOctet);
}

/**
 *
 * @param {ArrayBuffer} arrayBuffer
 */
export default function toHex(arrayBuffer) {
  const buff = new Uint8Array(arrayBuffer);
  const hexOctets = new Array(buff.length);

  for (let i = 0; i < buff.length; ++i) {
    hexOctets[i] = PRE_COMPUTED_BYTE_TO_HEX[buff[i]];
  }

  return hexOctets.join('');
}
