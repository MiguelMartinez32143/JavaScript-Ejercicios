// WeakSet (demo)
const ws = new WeakSet();
let objw = {};
ws.add(objw);
console.log(ws.has(objw));
