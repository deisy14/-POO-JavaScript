class Rectangle {
  constructor(ancho, alto) {
    this.ancho = ancho;
    this.alto = alto;
  }

  area() {
    return this.ancho * this.alto;
  }


  perimetro() {
    return 2 * (this.ancho + this.alto);
  }
}

let rect = new Rectangle(50, 30);

console.log("Área: " + rect.area());
console.log("Perímetro: " + rect.perimetro());