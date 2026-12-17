import Lab from "../assets/engine.js";
const chain = Lab.newChain();
Lab.add(chain, "Alice pays Bob 10");
Lab.add(chain, "Bob pays Charlie 5");
console.log(chain);
console.log("Before edit:", Lab.validate(chain));
chain[1].data = "Modified";
console.log("After edit:", Lab.validate(chain));
