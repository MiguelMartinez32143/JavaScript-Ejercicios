// Mock de fetch
function fakeFetch(){
  return new Promise((res)=> setTimeout(()=> res({ ok:true, json:()=>({ data:123 }) }), 50));
}
(async()=>{
  const r = await fakeFetch();
  const j = r.json();
  console.log(j.data);
})();
