import { chmodSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const bytes = readFileSync(input + "/" + name);

for (let i = 0; i < bytes.length; i++) {
  if ((bytes[i] | 32) > 96 && (bytes[i] | 32) < 123) bytes[i] ^= 32;
}

const path = output + "/" + name.replace(".in", ".out");
writeFileSync(path, bytes);
chmodSync(path, 0o644);
