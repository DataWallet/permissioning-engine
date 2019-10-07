const UNITS = 'KMGTPEZY';

/**
 *
 * @param {number} byteCount
 */
export default function humanReadableByteCount(byteCount) {
  if (byteCount < 1024) return `${byteCount} B`;
  const i = Math.floor(Math.log(byteCount) / Math.log(1024));
  let num = byteCount / 1024 ** i;

  const round = Math.round(num);
  if (round < 10) {
    num = +num.toFixed(2);
  } else if (round < 100) {
    num = +num.toFixed(1);
  } else {
    num = round;
  }
  return `${num} ${UNITS[i - 1]}B`;
}
