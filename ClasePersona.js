class Persona {
  constructor(nombre, edad, pais) {
    this.nombre = nombre;
    this.edad = edad;
    this.pais = pais;
  }
  mostrarDatos() {
    console.log("Nombre: " + this.nombre);
    console.log("Edad: " + this.edad);
    console.log("País: " + this.pais);
  }
}
let persona1 = new Persona("Juan", 20, "Colombia");
let persona2 = new Persona("Maria", 25, "México");

persona1.mostrarDatos();
persona2.mostrarDatos();