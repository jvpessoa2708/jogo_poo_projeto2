class RegistroEvento {
  constructor() {
    this['this']([]);
  }

  ['this'](eventosIniciais) {
    this.eventos = eventosIniciais;
  }

  adicionar(evento) {
    this.eventos.push(evento);
  }

  listar() {
    return [...this.eventos];
  }
}

module.exports = RegistroEvento;
