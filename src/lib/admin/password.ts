import "server-only";
import { randomInt } from "node:crypto";

// No 0/O, 1/l/I: the password is read out or written on paper.
const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";

/** Temporary password like "k7mq-r4tz-p9xe". The student changes it at first login. */
export function temporaryPassword() {
  const group = () => Array.from({ length: 4 }, () => alphabet[randomInt(alphabet.length)]).join("");
  return `${group()}-${group()}-${group()}`;
}
