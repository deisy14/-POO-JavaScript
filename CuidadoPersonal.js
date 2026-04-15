class Producto {
  constructor(id, nombre, precio) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
  }
  total(cantidad) {
    return this.precio * cantidad;
  }
}

class PersonalCareProduct extends Producto {
  constructor(id, nombre, precio, garantia) {
    super(id, nombre, precio);
    this.garantia = garantia;
  }
  total(cantidad) {
    return (this.precio * cantidad) + 10; // extra por garantía
  }
}


let p = new PersonalCareProduct(1, "Shampoo", 20, "1 año");


console.log(p.total(3));