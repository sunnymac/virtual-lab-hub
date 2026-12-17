import Lab from "../assets/engine.js";
const chain = Lab.newChain();
Lab.add(chain, "Dashboard record");
console.log(chain.map(b => ({ index: b.index, data: b.data, hash: b.hash })));
