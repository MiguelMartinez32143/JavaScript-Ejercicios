// JSON parse/stringify
const objj = { a:1, b:2 };
const str = JSON.stringify(objj);
console.log(str);
console.log(JSON.parse(str).a);
