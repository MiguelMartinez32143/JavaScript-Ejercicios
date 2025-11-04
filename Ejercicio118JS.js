// Promise básico
const p2 = new Promise((res)=>{ setTimeout(()=>res(42), 100); });
p2.then(v=>console.log(v));
