import * as secp256k1 from '@noble/secp256k1';
import './init';
import { sha256 } from '@noble/hashes/sha2.js';

// v3 note: secp256k1.sign() returns a compact 64-byte Uint8Array directly;
// v2 returned a Signature object. Handle both so the compat window stays open.
function toCompactBytes(signature: Uint8Array | { toCompactRawBytes(): Uint8Array }): Uint8Array {
  return signature instanceof Uint8Array ? signature : signature.toCompactRawBytes();
}

// Bitcoin CompactSize varint for the message length prefix.
function compactSizeLength(n: number): Uint8Array {
  if (n < 253) return new Uint8Array([n]);
  if (n <= 0xffff) return new Uint8Array([0xfd, n & 0xff, (n >> 8) & 0xff]);
  if (n <= 0xffffffff) {
    const out = new Uint8Array(5);
    out[0] = 0xfe;
    new DataView(out.buffer).setUint32(1, n, true);
    return out;
  }
  const out = new Uint8Array(9);
  out[0] = 0xff;
  new DataView(out.buffer).setBigUint64(1, BigInt(n), true);
  return out;
}

// Bitcoin signed-message digest: sha256d(prefix || compactSize(len) || message).
function messageHash(message: string): Uint8Array {
  const messageBuffer = Buffer.from(message, 'utf8');
  const prefix = Buffer.from('Bitcoin Signed Message:\n', 'utf8');
  return sha256(sha256(Buffer.concat([prefix, Buffer.from(compactSizeLength(messageBuffer.length)), messageBuffer])));
}

/**
 * Signs a message using the Bitcoin message signing format
 * @param message - The message to sign
 * @param privateKey - Private key as Buffer or hex string
 * @returns Signature as Buffer (64 bytes)
 */
export function signMessage(message: string, privateKey: Buffer | string): Buffer {
  const pk = typeof privateKey === 'string' ? Buffer.from(privateKey, 'hex') : privateKey;

  const hash = messageHash(message);

  // Sign the hash
  // Input is already a 32-byte hash; disable secp's own prehash
  const signature = secp256k1.sign(hash, pk, { prehash: false });
  return Buffer.from(toCompactBytes(signature));
}

/**
 * Verifies a signed message
 * @param message - The original message
 * @param signature - Signature as Buffer or hex string
 * @param publicKey - Public key as Buffer or hex string
 * @returns True if signature is valid
 */
export function verifyMessage(
  message: string,
  signature: Buffer | string,
  publicKey: Buffer | string
): boolean {
  try {
    const sig = typeof signature === 'string' ? Buffer.from(signature, 'hex') : signature;
    const pk = typeof publicKey === 'string' ? Buffer.from(publicKey, 'hex') : publicKey;

    // Create the message hash
    const hash = messageHash(message);

    // Verify the signature
    return secp256k1.verify(sig, hash, pk, { prehash: false });
  } catch {
    return false;
  }
}
