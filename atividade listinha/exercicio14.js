class Pedido {
    constructor(cliente) {
        this.cliente = cliente;
        this.itens = [];
    }

    adicionarItem(nome, preco) {
        this.itens.push({
            nome,
            preco
        });
    }

    calcularTotal() {
        return this.itens.reduce(
            (total, item) => total + item.preco,
            0
        );
    }
}

const pedido = new Pedido("julio");

pedido.adicionarItem(
    "travesseiro de anime",
    120
);

pedido.adicionarItem(
    "mousepad de anime",
    45
);

console.log(
    `Total: R$ ${pedido.calcularTotal()}`
);