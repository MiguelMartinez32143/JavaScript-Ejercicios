// Composición simple
const doble = x => x*2;
const inc2 = x => x+1;
const comp = x => doble(inc2(x));
console.log(comp(3));
