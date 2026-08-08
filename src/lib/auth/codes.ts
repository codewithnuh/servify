import "server-only";

import { createHash, randomBytes } from "node:crypto";
/**
 * One-time recovery codes.
 *
 * Codes are high-entropy random strings that are only ever stored as SHA-256
 * hashes, so a leaked database can never be replayed to recover an account.
 * Each code is single-use: using it marks the row as consumed, and once every
 * code has been used the account must regenerate a fresh set.
 */

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no I/O/0/1
const CODE_GROUP_LEN = 4;
const CODE_GROUP_COUNT = 3; // XXXX-XXXX-XXXX
export const RECOVERY_CODE_COUNT = 10;

function generateRecoveryCode(): string {
  const length = CODE_GROUP_LEN * CODE_GROUP_COUNT;
  const bytes = randomBytes(length);
  let raw = "";
  for (let i = 0; i < length; i++) {
    const byte = bytes[i] ?? 0;
    raw += CODE_ALPHABET.charAt(byte % CODE_ALPHABET.length);
  }
  const groups: string[] = [];
  for (let i = 0; i < CODE_GROUP_COUNT; i++) {
    groups.push(raw.slice(i * CODE_GROUP_LEN, (i + 1) * CODE_GROUP_LEN));
  }
  return groups.join("-");
}

export function generateRecoveryCodes(count = RECOVERY_CODE_COUNT): string[] {
  const seen = new Set<string>();
  const codes: string[] = [];
  while (codes.length < count) {
    const code = generateRecoveryCode();
    if (!seen.has(code)) {
      seen.add(code);
      codes.push(code);
    }
  }
  return codes;
}

/** Strip separators and upper-case a code before hashing or comparing. */
export function normalizeCode(code: string): string {
  return code.replace(/[^A-Za-z0-9]/g, "").toUpperCase();
}

/** Stable SHA-256 hash used to look up a code in the database. */
export function hashCode(code: string): string {
  return createHash("sha256").update(normalizeCode(code)).digest("hex");
}
