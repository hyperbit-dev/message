import { describe, it, expect } from 'vitest';
import { signMessage, verifyMessage } from '../src/index';
import { getPublicKey, sign as secpSign } from '@noble/secp256k1';
import { sha256 } from '@noble/hashes/sha2.js';

describe('Message', () => {
  describe('signMessage', () => {
    it('should sign a message with private key', () => {
      const privateKey = '1184cd2cdd640ca42cfc3a091c51d549b2f016d454b2774019c2b2d2e08529fd';
      const message = 'Hello, World!';
      const signature = signMessage(message, Buffer.from(privateKey, 'hex'));
      expect(signature).toBeDefined();
      expect(signature.length).toBe(64); // Compact signature is 64 bytes
    });

    it('should use the Bitcoin CompactSize message preimage', () => {
      const privateKey = Buffer.from('1184cd2cdd640ca42cfc3a091c51d549b2f016d454b2774019c2b2d2e08529fd', 'hex');
      const message = 'Hello, World!';
      // Independent construction per the Bitcoin signed-message spec:
      // sha256d("Bitcoin Signed Message:\n" || compactSize(len) || message)
      const msg = Buffer.from(message, 'utf8');
      const preimage = Buffer.concat([
        Buffer.from('Bitcoin Signed Message:\n', 'utf8'),
        Buffer.from([msg.length]), // 13 < 253 => single-byte varint
        msg,
      ]);
      const hash = sha256(sha256(preimage));
      const expected = Buffer.from(secpSign(hash, privateKey, { prehash: false }));
      expect(signMessage(message, privateKey)).toEqual(expected);
    });

    it('should use multi-byte varint lengths for long messages', () => {
      const privateKey = Buffer.from('1184cd2cdd640ca42cfc3a091c51d549b2f016d454b2774019c2b2d2e08529fd', 'hex');
      const message = 'x'.repeat(300); // length 300 => 0xfd prefix
      const msg = Buffer.from(message, 'utf8');
      const preimage = Buffer.concat([
        Buffer.from('Bitcoin Signed Message:\n', 'utf8'),
        Buffer.from([0xfd, msg.length & 0xff, (msg.length >> 8) & 0xff]),
        msg,
      ]);
      const hash = sha256(sha256(preimage));
      const expected = Buffer.from(secpSign(hash, privateKey, { prehash: false }));
      expect(signMessage(message, privateKey)).toEqual(expected);
    });
  });

  describe('verifyMessage', () => {
    it('should verify a valid signature', () => {
      const privateKey = '1184cd2cdd640ca42cfc3a091c51d549b2f016d454b2774019c2b2d2e08529fd';
      const message = 'Hello, World!';
      const signature = signMessage(message, Buffer.from(privateKey, 'hex'));

      // Get public key from private key
      const publicKey = getPublicKey(Buffer.from(privateKey, 'hex'));

      const isValid = verifyMessage(message, signature, Buffer.from(publicKey));
      expect(isValid).toBe(true);
    });

    it('should reject an invalid signature', () => {
      const privateKey = '1184cd2cdd640ca42cfc3a091c51d549b2f016d454b2774019c2b2d2e08529fd';
      const message = 'Hello, World!';
      const wrongMessage = 'Wrong message';
      const signature = signMessage(message, Buffer.from(privateKey, 'hex'));

      // Get public key from private key
      const publicKey = getPublicKey(Buffer.from(privateKey, 'hex'));

      const isValid = verifyMessage(wrongMessage, signature, Buffer.from(publicKey));
      expect(isValid).toBe(false);
    });
  });
});
