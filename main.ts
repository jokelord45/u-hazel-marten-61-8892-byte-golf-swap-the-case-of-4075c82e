import { chmodSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const bytes = readFileSync(input + "/" + name);

for (let index = 0; index < bytes.length; index++) {
  const byte = bytes[index];
  const lowered = byte | 32;
  if (lowered >= 97 && lowered <= 122) {
    bytes[index] = byte ^ 32;
  }
}

const path = output + "/" + name.replace(".in", ".out");
writeFileSync(path, bytes);
chmodSync(path, 0o644);
