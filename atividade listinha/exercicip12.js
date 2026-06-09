class Biblioteca {
    constructor() {
        this.livros = [];
    }

    adicionarLivro(titulo) {
        this.livros.push(titulo);
    }

    removerLivro(titulo) {
        this.livros = this.livros.filter(
            livro => livro !== titulo
        );
    }

    listarLivros() {
        console.log(this.livros);
    }
}

const biblioteca = new Biblioteca();

biblioteca.adicionarLivro("diario de um banana");
biblioteca.adicionarLivro("soul eater");
biblioteca.adicionarLivro("mob psycho 100");

biblioteca.removerLivro("diario de um banana");

biblioteca.listarLivros();