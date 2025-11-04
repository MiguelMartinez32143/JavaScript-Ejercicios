// Getters/Setters
class Usuario {
  constructor(){ this._n = ""; }
  get nombre(){ return this._n; }
  set nombre(v){ this._n = v.trim(); }
}
const u = new Usuario();
u.nombre = "  Ada  ";
console.log(u.nombre);
