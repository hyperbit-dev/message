/**
 * Library initialization for @hyperbitjs/message.
 *
 * @noble/secp256k1 v3 is dependency-free and requires the consumer to wire in
 * hash functions. This module must be imported once before any signing or
 * verification (index.ts does this; do not remove).
 */
import * as secp256k1 from '@noble/secp256k1';
import { hmac } from '@noble/hashes/hmac.js';
import { sha256 } from '@noble/hashes/sha2.js';

secp256k1.hashes.sha256 = sha256;
secp256k1.hashes.hmacSha256 = (key, message) =>
  hmac(sha256, key, message);

export {};
