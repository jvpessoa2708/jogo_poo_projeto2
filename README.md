# Jogo de Batalha com POO em JavaScript

Este projeto apresenta um mini jogo de batalha em turnos implementado em JavaScript utilizando conceitos de Programação Orientada a Objetos (POO).

## Requisitos atendidos

- **Herança e polimorfismo:** `Guerreiro`, `Mago` e `Arqueiro` herdam de `Personagem` e sobrescrevem o método `atacar`. `Inimigo` e `ChefeFinal` também estendem a hierarquia.
- **Atributos adicionais nas classes filhas:** cada herói possui um atributo privado específico (`#furia`, `#mana`, `#foco`) e o chefe conta com `#escudo`.
- **Membros estáticos:** `JogoUtils` contém três métodos estáticos de apoio (`gerarInteiroAleatorio`, `calcularGolpe`, `formatarStatus`).
- **Uso de `super()`:** construtores das classes derivadas chamam `super()` para reutilizar a inicialização da classe base.
- **Encapsulamento com atributos privados e getters/setters:** `Personagem`, `Guerreiro`, `Mago` e `Arqueiro` utilizam campos privados e pares `get`/`set` para controle de estado.
- **Uso do padrão `this()` em JavaScript:** `RegistroEvento`, `Arena` e `Jogo` empregam um método chamado `this()` (representado por `this['this'](...)` por limitação da linguagem) para demonstrar encadeamento de construção semelhante ao exigido nos requisitos originais.

## Executando o jogo

1. Certifique-se de ter o Node.js instalado (versão 16 ou superior).
2. Execute o jogo escolhendo um tipo de herói (`arqueiro`, `guerreiro` ou `mago`):

   ```bash
   node src/main.js guerreiro
   ```

   Se nenhum tipo for informado, o arqueiro será utilizado por padrão.

3. Acompanhe o log da batalha no terminal e descubra se o herói derrotou o chefe final.
