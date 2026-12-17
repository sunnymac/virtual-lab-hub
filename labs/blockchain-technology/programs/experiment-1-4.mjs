import Lab from "../assets/engine.js";
const l = Lab.ledger();
console.log("Supply before:", l.supply);
Lab.submit(l, "Alice", "Bob", 20);
Lab.settle(l);
console.log(l.balances, "Supply after:", l.supply);
