import Lab from "../assets/engine.js";
const keys = await Lab.signingKeys();
const message = "Alice pays Bob 10 demo coins";
const signature = await Lab.sign(keys, message);
console.log("Signature:", Lab.hex(signature));
console.log("Valid:", await Lab.verify(keys, message, signature));
console.log("Changed:", await Lab.verify(keys, message + "!", signature));
