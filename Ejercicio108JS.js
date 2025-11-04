// Intl.NumberFormat
const nf = new Intl.NumberFormat("es-CO",{ style:"currency", currency:"COP" });
console.log(nf.format(1234567.89));
