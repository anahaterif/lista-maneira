class Animal {
    constructor(nome, som) {
        this.nome = nome;
        this.som = som;
    }

    emitirSom() {
        console.log(`${this.nome} faz ${this.som}`);
    }
}

class Galo extends Animal {
    constructor(nome, cor) {
        super(nome, "cacarejo");
        this.cor = cor;
    }

    emitirSom() {
        console.log(`${this.nome} (${this.cor}) está cacarejando.`);
    }
}

const animal = new Animal(
    "arara",
    "grito"
);

const galo = new Galo(
    "Galo",
    "branco"
);

animal.emitirSom();
galo.emitirSom();