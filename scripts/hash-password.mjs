#!/usr/bin/env node
/**
 * Prints a scrypt hash for an admin password.
 *
 *   npm run hash:password -- "MyNewPassword"
 *
 * Copy the output into ADMIN_PASSWORD_HASH (or MANAGING_LEAD_PASSWORD_HASH /
 * BLOG_EDITOR_PASSWORD_HASH) in .env, then remove the plaintext variable.
 */

import { randomBytes, scryptSync } from "node:crypto";
import { createInterface } from "node:readline/promises";

const SCRYPT = { N: 16384, r: 8, p: 1, keyLength: 32 };

async function readPassword() {
  const fromArgs = process.argv.slice(2).join(" ");
  if (fromArgs) return fromArgs;

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  const answer = await rl.question("Password: ");
  rl.close();
  return answer;
}

const password = await readPassword();
if (!password || password.length < 8) {
  console.error("Use a password of at least 8 characters.");
  process.exit(1);
}

const salt = randomBytes(16);
const derived = scryptSync(password, salt, SCRYPT.keyLength, {
  N: SCRYPT.N,
  r: SCRYPT.r,
  p: SCRYPT.p,
});

console.log(`scrypt:${salt.toString("hex")}:${derived.toString("hex")}`);
