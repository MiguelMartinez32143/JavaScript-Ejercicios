// Clases
class Rect {
  constructor(w,h){ this.w=w; this.h=h; }
  area(){ return this.w*this.h; }
}
console.log(new Rect(3,4).area());
