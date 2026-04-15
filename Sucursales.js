class Bank {
  constructor(nombre) {
    this.nombre = nombre;
    this.sucursales = [];
  }

  agregar(s) { this.sucursales.push(s); }

  eliminar(s) {
    this.sucursales = this.sucursales.filter(x => x !== s);
  }

  mostrar() {
    return this.sucursales;
  }
}


let b = new Bank("Mi Banco");

// Operaciones
b.agregar("Centro");
b.agregar("Norte");
b.agregar("Sur");

b.eliminar("Norte");


console.log(b.mostrar());