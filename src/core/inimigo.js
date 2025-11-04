const Personagem = require('./personagem');
const JogoUtils = require('./jogoUtils');

class Inimigo extends Personagem {
  constructor(nome, vida, ataqueBase) {
    super(nome, vida, ataqueBase);
  }

  provocar() {
    return `${this.nome} rosna desafiadoramente!`;
  }

  atacar() {
    return JogoUtils.calcularGolpe(this.ataqueBase, 12);
  }
}

module.exports = Inimigo;
