class Forma {
    calcularArea() {
        return 0;
    }
}

class Circulo extends Forma {
    constructor(raio) {
        super();
        this.raio = raio;
    }

    calcularArea() {
        return Math.PI * this.raio ** 2;
    }
}

class Retangulo extends Forma {
    constructor(largura, altura) {
        super();
        this.largura = largura;
        this.altura = altura;
    }

    calcularArea() {
        return this.largura * this.altura;
    }
}

class Triangulo extends Forma {
    constructor(base, altura) {
        super();
        this.base = base;
        this.altura = altura;
    }

    calcularArea() {
        return (this.base * this.altura) / 2;
    }
}

const listaFormas = [
    new Circulo(6),
    new Retangulo(9, 5),
    new Triangulo(7, 8)
];

for (let i = 0; i < listaFormas.length; i++) {
    console.log(listaFormas[i].calcularArea());
}