const Personagem = require('./personagem');
const JogoUtils = require('./jogoUtils');

class Mago extends Personagem {
  #mana;

  constructor(nome) {
    super(nome, 90, 25);
    this.#mana = 100;
  }

  get mana() {
    return this.#mana;
  }

  set mana(novoValor) {
    this.#mana = Math.max(0, Math.min(150, novoValor));
  }

  regenerarMana() {
    this.mana += 15;
  }

  atacar() {
    const custo = 20;
    if (this.#mana < custo) {
      this.regenerarMana();
      return JogoUtils.calcularGolpe(this.ataqueBase / 2, 5);
    }

    this.mana = this.#mana - custo;
    const dano = JogoUtils.calcularGolpe(this.ataqueBase + 15, 20);
    return dano;
  }
}

module.exports = Mago;
