class Animal {
  constructor(especie, sonido) {
    this.especie = especie;
    this.sonido = sonido;
  }
  hacerSonido() {
    return this.sonido;
  }
}

class Perro extends Animal {
  constructor(especie, sonido, color) {
    super(especie, sonido);
    this.color = color;
  }
  hacerSonido() {
    return `${this.sonido} - color: ${this.color}`;
  }
}


let p = new Perro("Perro", "Guau", "Negro");


console.log(p.hacerSonido());