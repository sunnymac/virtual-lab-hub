import Lab from "../assets/engine.js";
const b = Lab.block(1, "Certificate #101", "0".repeat(64), 2);
Lab.mine(b);
console.log(b);
console.log("Valid:", Lab.valid(b, b.previous));
b.data = "Edited certificate";
console.log("After edit:", Lab.valid(b, b.previous));
