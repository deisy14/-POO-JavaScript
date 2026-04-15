class cuenta{
    constructor(numerocuenta, saldo){
        this.numerocuenta=numerocuenta;
        this.saldo=saldo;
    }
    depositar(monto){ this.saldo += monto}
    retirar(monto){ this.saldo -= monto}
}
let c1 = new cuenta(" 001",1000);
let c2 = new cuenta(" 002",700);

c1.depositar(5000);
c1.retirar(900);

c2.depositar(200);
c2.retirar(800);

console.log(c1.numerocuenta, c1.saldo);
console.log(c2.numerocuenta, c2.saldo);