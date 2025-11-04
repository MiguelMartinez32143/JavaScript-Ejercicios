// hasOwn
const obj3 = Object.create({ h: 1 });
obj3.p = 2;
console.log(Object.hasOwn(obj3,"p"));
console.log(Object.hasOwn(obj3,"h"));
