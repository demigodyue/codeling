// Closes a message with a key, so that only the gate and the runner can read or write it.
// A learner's program can reach the line on which Lambda hands out jobs. With this, all it finds there is noise,
// and an answer it makes up is refused. aws/gate/seal.mjs does the same on the other side.
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";

export function seal(key: string, value: unknown) {
  const iv = randomBytes(12);
  const c = createCipheriv("aes-256-gcm", Buffer.from(key, "hex"), iv);
  const text = Buffer.concat([c.update(JSON.stringify(value), "utf8"), c.final()]);
  return Buffer.concat([iv, c.getAuthTag(), text]).toString("base64");
}
/** Throws when the message was not closed with this key, or was changed. */
export function unseal(key: string, sealed: string) {
  const b = Buffer.from(sealed, "base64");
  const d = createDecipheriv("aes-256-gcm", Buffer.from(key, "hex"), b.subarray(0, 12), { authTagLength: 16 });
  d.setAuthTag(b.subarray(12, 28));
  return JSON.parse(Buffer.concat([d.update(b.subarray(28)), d.final()]).toString("utf8"));
}
