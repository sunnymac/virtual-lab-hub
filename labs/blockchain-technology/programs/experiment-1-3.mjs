import Lab from "../assets/engine.js";
const a = Lab.newChain();
const b = JSON.parse(JSON.stringify(a));
Lab.add(a, "New record");
if (Lab.validate(a).every(Boolean) && a.length > b.length) {
  b.splice(0, b.length, ...JSON.parse(JSON.stringify(a)));
}
console.log("Peer heights:", a.length, b.length);
