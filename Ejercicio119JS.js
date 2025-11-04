// async/await
function espera(ms){ return new Promise(r=>setTimeout(r,ms)); }
async function demo(){
  await espera(50);
  return 7;
}
demo().then(console.log);
