import Lab from "../assets/engine.js";
const layers = Lab.merkle(["A", "B", "C", "D"]);
const proof = Lab.proof(layers, 1);
console.log("Root:", layers.at(-1)[0]);
console.log("Valid:", Lab.verifyProof("B", proof, layers.at(-1)[0]));
