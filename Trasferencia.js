class BankAccount {
  constructor(num, nombre, saldo) {
    this.num = num;
    this.nombre = nombre;
    this.saldo = saldo;
  }

  depositar(m) { this.saldo += m; }

  retirar(m) { this.saldo -= m; }

  transferir(m, cuenta) {
    this.retirar(m);
    cuenta.depositar(m);
  }
}


let c1 = new BankAccount("001", "Ana", 1000);
let c2 = new BankAccount("002", "Luis", 500);


c1.depositar(200);
c1.retirar(100);
c1.transferir(300, c2);

// Mostrar resultados
console.log(c1.saldo);
console.log(c2.saldo);