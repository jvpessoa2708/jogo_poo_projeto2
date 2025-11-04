const RegistroEvento = require('./registroEvento');

class Arena {
  constructor(heroi, inimigo) {
    this['this'](heroi, inimigo);
  }

  ['this'](heroi, inimigo) {
    this.heroi = heroi;
    this.inimigo = inimigo;
    this.registro = new RegistroEvento();
  }

  executarTurno() {
    const danoHeroi = this.heroi.atacar();
    this.inimigo.receberDano(danoHeroi);
    this.registro.adicionar(`${this.heroi.nome} causa ${danoHeroi} de dano.`);

    if (!this.inimigo.estaVivo()) {
      return;
    }

    const danoInimigo = this.inimigo.atacar();
    this.heroi.receberDano(danoInimigo);
    this.registro.adicionar(`${this.inimigo.nome} retalia com ${danoInimigo} de dano.`);
  }

  batalhar() {
    while (this.heroi.estaVivo() && this.inimigo.estaVivo()) {
      this.executarTurno();
    }
    return this.heroi.estaVivo();
  }
}

module.exports = Arena;
