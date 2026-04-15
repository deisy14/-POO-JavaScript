class Vehiculo {
  constructor(marca, modelo, año) {
    this.marca = marca;
    this.modelo = modelo;
    this.año = año;
  }

  mostrarDatos() {
    console.log("Marca: " + this.marca);
    console.log("Modelo: " + this.modelo);
    console.log("Año: " + this.año);
  }
}

class Coche extends Vehiculo {
  constructor(marca, modelo, año, puertas) {
    super(marca, modelo, año); 
    this.puertas = puertas;
  }


  mostrarDatos() {
    super.mostrarDatos(); 
    console.log("Puertas: " + this.puertas);

  }
}

let carro = new Coche("Toyota", "Corolla", 2022, 4);

carro.mostrarDatos();