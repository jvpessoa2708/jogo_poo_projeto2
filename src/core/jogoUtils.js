class JogoUtils {
  static gerarInteiroAleatorio(min, max) {
    const inferior = Math.ceil(min);
    const superior = Math.floor(max);
    return Math.floor(Math.random() * (superior - inferior + 1)) + inferior;
  }

  static calcularGolpe(base, variacaoPercentual) {
    const variacao = base * (variacaoPercentual / 100);
    const minimo = Math.max(1, base - variacao);
    const maximo = base + variacao;
    return JogoUtils.gerarInteiroAleatorio(minimo, maximo);
  }

  static formatarStatus(personagem) {
    return `${personagem.nome} | Vida: ${personagem.vida} | Ataque: ${personagem.ataqueBase}`;
  }
}

module.exports = JogoUtils;
