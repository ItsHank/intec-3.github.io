import bcrypt from "bcrypt";

const hash = await bcrypt.hash("seltecit1234", 10);

console.log("HASH_GENERADO:");
console.log(hash);