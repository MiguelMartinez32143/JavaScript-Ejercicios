// Closure
function contador(){
  let c = 0;
  return function(){ c++; return c; };
}
const inc = contador();
console.log(inc());
console.log(inc());
