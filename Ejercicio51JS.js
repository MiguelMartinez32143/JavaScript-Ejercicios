// Scope
let m = 1;
function f(){
  let m = 2;
  console.log(m);
}
f();
console.log(m);
