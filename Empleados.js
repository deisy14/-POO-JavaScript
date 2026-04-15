class Empleado {
  constructor(nombre, salario) {
    this.nombre = nombre;
    this.salario = salario;
  }
  salarioAnual() {
    return this.salario * 12;
  }
}

class Gerente extends Empleado {
  constructor(nombre, salario, departamento) {
    super(nombre, salario);
    this.departamento = departamento;
  }
  salarioAnual() {
    return (this.salario * 12) + 2000; 
  }
}


let m1 = new Gerente("Ana", 2000, "Ventas");
let m2 = new Gerente("Luis", 2500, "TI");


console.log(m1.nombre, m1.salarioAnual());
console.log(m2.nombre, m2.salarioAnual());