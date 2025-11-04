// WeakMap (demo)
const wm = new WeakMap();
let key = {};
wm.set(key, 123);
console.log(wm.has(key));
