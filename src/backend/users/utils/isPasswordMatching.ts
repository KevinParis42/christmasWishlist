import { scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scryptAsync = promisify(scrypt);

export async function isPasswordMatching(
  password: string,
  passwordHash: string
) {
  const [salt, expectedKey] = passwordHash.split(':');
  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
  return timingSafeEqual(derivedKey, Buffer.from(expectedKey, 'hex'));
}
