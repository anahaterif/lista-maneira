class Pessoa {
    constructor(nome, idade, email) {
        this.nome = nome;
        this.idade = idade;
        this.email = email;
    }

    fazerAniversario() {
        this.idade++;
    }

    apresentar() {
        console.log(`Olá, meu nome é ${this.nome}, tenho ${this.idade} anos e meu email é ${this.email}`);
    }
}

const pessoa = new Pessoa(
    "larissa",
    18,
    "larissagames6767@gmail.com"
);

pessoa.fazerAniversario();
pessoa.apresentar();