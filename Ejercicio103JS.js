// try/catch/finally
try {
  JSON.parse("{x:1}");
} catch (e) {
  console.log("Error capturado");
} finally {
  console.log("Siempre");
}
