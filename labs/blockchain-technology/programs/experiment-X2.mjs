import Lab from "../assets/engine.js";
const n = 3233n, e = 17n, d = 2753n;
const ciphertext = Lab.modpow(65n, e, n);
console.log("Ciphertext:", ciphertext);
console.log("Recovered:", Lab.modpow(ciphertext, d, n));
