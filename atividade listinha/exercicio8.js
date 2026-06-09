class Funcionario {
    constructor(nome, salario, cargo) {
        this.nome = nome;
        this.salario = salario;
        this.cargo = cargo;
    }
}

class Supervisor extends Funcionario {
    constructor(nome, salario, bonus) {
        super(nome, salario, "Supervisor");
        this.bonus = bonus;
        this.equipe = [];
    }

    adicionarMembro(nomeFuncionario) {
        this.equipe.push(nomeFuncionario);
    }

    calcularSalarioTotal() {
        return this.salario + this.bonus;
    }
}

const funcionario = new Funcionario(
    "Geovanna",
    600,
    "Estagiária"
);

const supervisor = new Supervisor(
    "Ana",
    5500,
    1200
);

supervisor.adicionarMembro("Luiz");
supervisor.adicionarMembro("Julio");

console.log(funcionario);
console.log(supervisor.calcularSalarioTotal());
console.log(supervisor.equipe);