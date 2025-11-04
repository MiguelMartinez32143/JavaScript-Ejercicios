// Regex: validar email simple (demo)
const email = "a@b.co";
const r = /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/;
console.log(r.test(email));
