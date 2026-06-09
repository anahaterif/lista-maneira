class Funcionario {
    constructor(nome, salarioBase) {
        this.nome = nome;
        this.salarioBase = salarioBase;
    }

    calcularSalario() {
        return this.salarioBase;
    }
}

class Gerente extends Funcionario {
    constructor(nome, salarioBase, bonus) {
        super(nome, salarioBase);
        this.bonus = bonus;
    }

    calcularSalario() {
        return this.salarioBase + this.bonus;
    }
}

class Vendedor extends Funcionario {
    constructor(nome, salarioBase, comissao) {
        super(nome, salarioBase);
        this.comissao = comissao;
    }

    calcularSalario() {
        return this.salarioBase + this.comissao;
    }
}

const gerente = new Gerente("guilherme", 2500, 1500);
const vendedor = new Vendedor("gabriel", 5200, 4800);

console.log(gerente.calcularSalario());
console.log(vendedor.calcularSalario());