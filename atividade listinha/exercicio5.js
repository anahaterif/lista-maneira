class Carro {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
    }

    exibirInfo() {
        console.log(
            `${this.marca} ${this.modelo} - Ano ${this.ano}`
        );
    }
}

const carro = new Carro(
    "Gol",
    "Quadrado",
    2022
);

carro.exibirInfo();