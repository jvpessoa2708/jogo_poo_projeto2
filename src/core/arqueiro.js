const Personagem = require('./personagem');
const JogoUtils = require('./jogoUtils');

class Arqueiro extends Personagem {
  #foco;

  constructor(nome) {
    super(nome, 100, 18);
    this.#foco = 50;
  }

  get foco() {
    return this.#foco;
  }

  set foco(novoValor) {
    this.#foco = Math.max(0, Math.min(100, novoValor));
  }

  prepararDisparo() {
    this.foco = this.#foco + 25;
  }

  atacar() {
    if (this.#foco >= 50) {
      this.foco = this.#foco - 40;
      return JogoUtils.calcularGolpe(this.ataqueBase + 20, 25);
    }

    this.prepararDisparo();
    return JogoUtils.calcularGolpe(this.ataqueBase, 10);
  }
}

module.exports = Arqueiro;
