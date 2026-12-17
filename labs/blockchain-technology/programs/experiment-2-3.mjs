import Lab from "../assets/engine.js";
const l = Lab.ledger();
const chain = Lab.newChain();
Lab.submit(l, "Alice", "Charlie", 15);
Lab.add(chain, JSON.stringify(l.pending) + " + reward 10", 2);
Lab.settle(l, 10);
console.log(chain, l.balances, "Supply:", l.supply);
