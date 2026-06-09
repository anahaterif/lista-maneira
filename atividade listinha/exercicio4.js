class Aluno {
    constructor(nome, nota1, nota2) {
        this.nome = nome;
        this.nota1 = nota1;
        this.nota2 = nota2;
    }

    calcularMedia() {
        return (this.nota1 + this.nota2) / 2;
    }

    situacao() {
        return this.calcularMedia() >= 6 ? "Aprovado" : "Reprovado";
    }
}

const aluno = new Aluno("Gabriel", 5, 4);
console.log(aluno.calcularMedia());
console.log(aluno.situacao());