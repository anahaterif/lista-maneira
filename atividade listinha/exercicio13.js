class Endereco {
    constructor(rua, cidade, cep) {
        this.rua = rua;
        this.cidade = cidade;
        this.cep = cep;
    }
}

class Contato {
    constructor(telefone, email) {
        this.telefone = telefone;
        this.email = email;
    }
}

class Usuario {
    constructor(nome, endereco, contato) {
        this.nome = nome;
        this.endereco = endereco;
        this.contato = contato;
    }

    mostrarDados() {
        console.log(`
Nome: ${this.nome}

Rua: ${this.endereco.rua}
Cidade: ${this.endereco.cidade}
CEP: ${this.endereco.cep}

Telefone: ${this.contato.telefone}
Email: ${this.contato.email}
`);
    }
}

const usuario = new Usuario(
    "luiz",
    new Endereco(
        "rua das flores",
        "sao paulo",
        "12345-678"
    ),
    new Contato(
        "(67) 87247-0140",
        "luiza@email.com"
    )
);

usuario.mostrarDados();