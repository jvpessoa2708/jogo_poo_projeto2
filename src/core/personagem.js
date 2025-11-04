const JogoUtils = require('./jogoUtils');

class Personagem {
  #nome;
  #vida;
  #ataqueBase;

  constructor(nome, vida, ataqueBase) {
    this.#configurarPersonagem(nome, vida, ataqueBase);
  }

  #configurarPersonagem(nome, vida, ataqueBase) {
    this.#nome = nome;
    this.#vida = vida;
    this.#ataqueBase = ataqueBase;
  }

  get nome() {
    return this.#nome;
  }

  set nome(novoNome) {
    this.#nome = novoNome;
  }

  get vida() {
    return this.#vida;
  }

  set vida(novaVida) {
    this.#vida = Math.max(0, novaVida);
  }

  get ataqueBase() {
    return this.#ataqueBase;
  }

  set ataqueBase(novoAtaque) {
    this.#ataqueBase = Math.max(1, novoAtaque);
  }

  atacar() {
    return JogoUtils.calcularGolpe(this.#ataqueBase, 10);
  }

  receberDano(dano) {
    this.vida = this.#vida - dano;
  }

  estaVivo() {
    return this.#vida > 0;
  }

  descrever() {
    return JogoUtils.formatarStatus(this);
  }
}

module.exports = Personagem;
