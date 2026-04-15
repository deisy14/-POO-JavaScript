class Shape {}

class Circle extends Shape {
  constructor(r) { super(); this.r = r; }
  area() { return Math.PI * this.r * this.r; }
}

class Triangle extends Shape {
  constructor(b, h) { super(); this.b = b; this.h = h; }
  area() { return (this.b * this.h) / 2; }
}

let c = new Circle(6);
let t = new Triangle(4, 5);

console.log(c.area());
console.log(t.area());