import Lab from "../assets/engine.js";
const l = Lab.ledger();
Lab.submit(l, "Alice", "Bob", 20);
console.log("Pending:", l.pending);
Lab.settle(l);
console.log("Balances:", l.balances);
