const Arena = require('./arena');
const Guerreiro = require('./guerreiro');
const Mago = require('./mago');
const Arqueiro = require('./arqueiro');
const ChefeFinal = require('./chefeFinal');

class Jogo {
  constructor(tipoHeroi) {
    this['this'](tipoHeroi);
  }

  ['this'](tipoHeroi) {
    this.tipoHeroi = tipoHeroi;
    this.heroi = this.#criarHeroi(tipoHeroi);
    this.chefe = new ChefeFinal();
    this.arena = new Arena(this.heroi, this.chefe);
  }

  #criarHeroi(tipoHeroi) {
    const escolhaNormalizada = (tipoHeroi || '').toLowerCase();
    switch (escolhaNormalizada) {
      case 'guerreiro':
        return new Guerreiro('Lâmina Valente');
      case 'mago':
        return new Mago('Arcano Sábio');
      case 'arqueiro':
      default:
        return new Arqueiro('Olho Certeiro');
    }
  }

  iniciar() {
    const heroiVenceu = this.arena.batalhar();
    const vencedor = heroiVenceu ? this.heroi : this.chefe;
    return {
      vencedor,
      heroiVenceu,
      eventos: this.arena.registro.listar(),
    };
  }
}

module.exports = Jogo;
