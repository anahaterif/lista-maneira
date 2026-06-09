class Produto {
    constructor(nome, preco, estoque) {
        this.nome = nome;
        this.preco = preco;
        this.estoque = estoque;
    }

    vender(qtd) {
        if (qtd <= this.estoque) {
            this.estoque -= qtd;
        }
    }

    mostrarDados() {
        console.log(
            `${this.nome} | Preço: R$${this.preco} | Estoque: ${this.estoque}`
        );
    }
}

const produto = new Produto("Teclado", 120, 20);
produto.vender(3);
produto.mostrarDados();