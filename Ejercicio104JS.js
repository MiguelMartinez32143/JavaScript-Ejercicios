// throw
function check(n){ if(n<0) throw new Error("negativo"); return n; }
console.log(check(1));
try { console.log(check(-1)); } catch(e){ console.log("Oops"); }
