// Herencia
class Animal { hablar(){ console.log("..."); } }
class Perro extends Animal { hablar(){ console.log("Guau"); } }
new Perro().hablar();
