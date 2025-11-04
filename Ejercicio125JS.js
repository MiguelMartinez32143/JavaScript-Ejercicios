// JSON y reviver
const str2 = '{"fecha":"2025-01-01"}';
const o = JSON.parse(str2, (k,v)=> k==="fecha" ? new Date(v) : v );
console.log(o.fecha instanceof Date);
