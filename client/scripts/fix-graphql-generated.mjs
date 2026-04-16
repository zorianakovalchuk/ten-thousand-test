/**
 * GraphQL Codegen + typescript-rtk-query emits `new TypedDocumentString(\`...\`)`.
 * At runtime that can stringify to "[object Object]" and break Apollo. Convert to
 * plain template literal strings.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(__dirname, "../src/store/generated/graphql.ts");

let s = fs.readFileSync(file, "utf8");

s = s.replace(/^import \{ TypedDocumentString \} from [^;]+;\s*\n?/m, "");
s = s.replace(/new TypedDocumentString\(/g, "");
s = s.replace(/    `\);/g, "    `;");

fs.writeFileSync(file, s);
console.log("fix-graphql-generated: converted TypedDocumentString → plain strings");
