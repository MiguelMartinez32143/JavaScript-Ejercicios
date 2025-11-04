// Manejo de errores asíncronos
async function fallar(){ throw new Error("X"); }
(async()=>{
  try{ await fallar(); } catch(e){ console.log("capturado"); }
})();
