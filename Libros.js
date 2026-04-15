class Book {
  constructor(titulo, autor, año) {
    this.titulo = titulo;
    this.autor = autor;
    this.año = año;
  }
  mostrar() {
    return `${this.titulo} - ${this.autor} (${this.año})`;
  }
}

class Ebook extends Book {
  constructor(titulo, autor, año, precio) {
    super(titulo, autor, año);
    this.precio = precio;
  }
  mostrar() {
    return `${this.titulo} - ${this.autor} (${this.año}) - $${this.precio}`;
  }
}


let libro = new Ebook("Python", "Deisy Pizo", 2024, 300.000);


console.log(libro.mostrar());