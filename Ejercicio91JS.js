// Copia superficial
const origen = { a:1, b:{ c:2 } };
const copia = { ...origen };
copia.a = 99;
console.log(origen.a, copia.a);
