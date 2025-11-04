const Inimigo = require('./inimigo');
const JogoUtils = require('./jogoUtils');

class ChefeFinal extends Inimigo {
  #escudo;

  constructor() {
    super('Dragão Ancião', 250, 30);
    this.#escudo = 40;
  }

  reduzirEscudo() {
    this.#escudo = Math.max(0, this.#escudo - 10);
  }

  atacar() {
    const danoBase = super.atacar();
    const bonus = this.#escudo > 0 ? 10 : 0;
    if (this.#escudo > 0 && JogoUtils.gerarInteiroAleatorio(0, 100) > 60) {
      this.reduzirEscudo();
    }
    return danoBase + bonus;
  }

  receberDano(dano) {
    const danoReduzido = Math.max(0, dano - this.#escudo);
    if (this.#escudo > 0) {
      this.reduzirEscudo();
    }
    super.receberDano(danoReduzido);
  }
}

module.exports = ChefeFinal;
