// Prototipos
function Persona(nombre){ this.nombre = nombre; }
Persona.prototype.saludar = function(){ console.log("Hola " + this.nombre); };
new Persona("Ana").saludar();
