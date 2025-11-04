const Personagem = require('./personagem');
const JogoUtils = require('./jogoUtils');

class Guerreiro extends Personagem {
  #furia;

  constructor(nome) {
    super(nome, 120, 20);
    this.#furia = 0;
  }

  get furia() {
    return this.#furia;
  }

  set furia(novoValor) {
    this.#furia = Math.max(0, Math.min(100, novoValor));
  }

  aumentarFuria() {
    this.furia += 20;
  }

  atacar() {
    const bonus = Math.floor(this.#furia / 20) * 5;
    const dano = JogoUtils.calcularGolpe(this.ataqueBase + bonus, 15);
    this.furia = Math.max(0, this.#furia - 10);
    return dano;
  }
}

module.exports = Guerreiro;
