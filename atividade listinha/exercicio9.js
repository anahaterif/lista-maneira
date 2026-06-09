class Veiculo {
    constructor(marca, modelo, velocidade) {
        this.marca = marca;
        this.modelo = modelo;
        this.velocidade = velocidade;
    }

    acelerar(valor) {
        this.velocidade += valor;
        return this.velocidade;
    }

    frear(valor) {
        this.velocidade -= valor;
        return this.velocidade;
    }
}

class Carro extends Veiculo {
    constructor(marca, modelo, velocidade, combustivel, tanque) {
        super(marca, modelo, velocidade);
        this.combustivel = combustivel;
        this.tanque = tanque;
    }

    acelerar(consumo, valor) {
        this.tanque -= consumo;
        return super.acelerar(valor);
    }
}

class CarroEletrico extends Veiculo {
    constructor(marca, modelo, velocidade, bateria) {
        super(marca, modelo, velocidade);
        this.bateria = bateria;
    }

    acelerar(consumo, valor) {
        this.bateria -= consumo;
        return super.acelerar(valor);
    }
}

const veiculo = new Veiculo(
    "gol",
    "bolinha",
    0
);

const carro = new Carro(
    "gol",
    "quadrado",
    0,
    "Gasolina",
    50
);

const eletrico = new CarroEletrico(
    "ford",
    "ka",
    0,
    100
);

console.log(veiculo.acelerar(80));
console.log(veiculo.frear(20));

console.log(carro.acelerar(5, 120));
console.log(carro.frear(40));

console.log(eletrico.acelerar(10, 150));
console.log(eletrico.frear(50));