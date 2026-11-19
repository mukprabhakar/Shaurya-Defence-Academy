#!/usr/bin/env node
/**
 * Prints a 32-byte random secret for AUTH_SECRET.
 *
 *   npm run secret
 */

import { randomBytes } from "node:crypto";

console.log(randomBytes(32).toString("hex"));
