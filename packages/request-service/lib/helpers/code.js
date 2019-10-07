import generate from 'nanoid/generate';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export default function generateCode() {
  return generate(ALPHABET, 6);
}
