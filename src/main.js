const Jogo = require('./core/jogo');

const tiposDisponiveis = ['arqueiro', 'guerreiro', 'mago'];
const tipoHeroiInformado = process.argv[2];

if (tipoHeroiInformado && !tiposDisponiveis.includes(tipoHeroiInformado.toLowerCase())) {
  console.log('Tipo de herói inválido. Escolha entre arqueiro, guerreiro ou mago.');
  process.exit(1);
}

const jogo = new Jogo(tipoHeroiInformado || 'arqueiro');
const descricaoHeroi = jogo.heroi.descrever();
const descricaoChefe = jogo.chefe.descrever();
const resultado = jogo.iniciar();

console.log('=== Arena Mística ===');
console.log(`Herói escolhido: ${descricaoHeroi}`);
console.log(`Chefe final: ${descricaoChefe}`);
console.log('\nTurnos da batalha:');
resultado.eventos.forEach((evento, indice) => {
  console.log(`${indice + 1}. ${evento}`);
});

console.log('\nResultado final:');
if (resultado.heroiVenceu) {
  console.log(`Vitória! ${resultado.vencedor.nome} derrotou o ${jogo.chefe.nome}.`);
} else {
  console.log(`Derrota! ${resultado.vencedor.nome} protege o tesouro.`);
}
