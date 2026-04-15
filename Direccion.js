class Universidad {
  constructor(nombre) {
    this.nombre = nombre;
    this.departamentos = [];
  }

  agregar(d) { this.departamentos.push(d); }

  eliminar(d) {
    this.departamentos = this.departamentos.filter(x => x !== d);
  }

  mostrar() {
    return this.departamentos;
  }
}


let u = new Universidad("Mi U");


u.agregar("Sistemas");
u.agregar("Administración");
u.agregar("Derecho");

u.eliminar("Derecho");


console.log(u.mostrar());