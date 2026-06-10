# Calculadora Web

Projeto desenvolvido durante meus estudos de JavaScript, com o objetivo de praticar manipulação do DOM, eventos, funções, lógica de programação e armazenamento de dados no navegador.

## Sobre o projeto

A Calculadora Web é uma aplicação simples e funcional criada com HTML, CSS e JavaScript. O usuário pode realizar operações matemáticas básicas diretamente pela interface da calculadora ou utilizando o teclado.

O projeto também conta com tratamento de erro para divisão por zero, permite continuar calculando a partir do resultado anterior e armazena o histórico de operações no navegador utilizando Local Storage.

Além disso, foi implementado o uso de Session Storage para armazenar uma sessão temporária de cálculos, reforçando a diferença entre dados persistentes e dados temporários no navegador.

## Funcionalidades

* Inserção de números pelo clique nos botões
* Suporte ao uso do teclado
* Operações de adição, subtração, multiplicação e divisão
* Botão para limpar a calculadora
* Execução do cálculo com o botão de igual
* Tratamento de erro para divisão por zero
* Continuação de operações após exibir o resultado
* Feedback visual ao pressionar botões
* Histórico de operações salvo no Local Storage
* Botão para limpar o histórico salvo
* Armazenamento temporário da sessão de cálculos com Session Storage
* Recuperação da última operação ao recarregar a página

## Tecnologias utilizadas

* HTML5
* CSS3
* JavaScript

## Conceitos praticados

* Manipulação do DOM
* Seleção de elementos com `getElementById` e `querySelectorAll`
* Eventos de clique com `addEventListener`
* Eventos de teclado com `keydown`
* Funções
* Condicionais
* Estrutura `switch`
* Conversão de tipos com `Number()` e `String()`
* Manipulação de classes com `classList`
* Tratamento de erros em operações matemáticas
* Local Storage
* Session Storage
* `localStorage.setItem`
* `localStorage.getItem`
* `localStorage.removeItem`
* `sessionStorage.setItem`
* `JSON.stringify`
* `JSON.parse`
* Persistência de dados no navegador

## Como executar o projeto

1. Clone este repositório:

```bash
git clone https://github.com/fsgui89/calculadora-web.git
```

2. Acesse a pasta do projeto:

```bash
cd calculadora-web
```

3. Abra o arquivo `index.html` no navegador.

Também é possível executar utilizando a extensão Live Server no VS Code.

## Como usar

1. Clique nos números da calculadora ou utilize o teclado.
2. Escolha uma operação matemática: adição, subtração, multiplicação ou divisão.
3. Clique em `=` ou pressione `Enter` para visualizar o resultado.
4. Clique em `C` ou pressione `Escape` para limpar a calculadora.
5. O histórico das operações realizadas será salvo automaticamente.
6. Para apagar o histórico, clique em `Limpar Histórico`.

## Armazenamento de dados

Este projeto utiliza duas formas de armazenamento no navegador:

### Local Storage

O Local Storage é utilizado para salvar o histórico de operações e a última operação realizada. Esses dados continuam disponíveis mesmo após atualizar a página ou fechar o navegador.

### Session Storage

O Session Storage é utilizado para armazenar temporariamente a sessão de cálculos. Esses dados são mantidos apenas enquanto a aba ou sessão do navegador estiver aberta.

## Aprendizados

Durante o desenvolvimento deste projeto, pratiquei como o JavaScript pode controlar o estado de uma aplicação, capturar eventos do usuário e atualizar a interface em tempo real.

A principal dificuldade foi organizar a lógica da calculadora, armazenando o número atual, o número anterior e a operação escolhida. Também foi importante tratar casos como divisão por zero e permitir que o usuário continuasse calculando a partir do resultado anterior.

Na evolução do projeto, também pratiquei o uso de Local Storage e Session Storage para armazenar dados no navegador. Com isso, a calculadora passou a manter um histórico de operações e recuperar informações mesmo após o recarregamento da página.

Esse projeto ajudou a consolidar conceitos fundamentais de JavaScript aplicados em uma interface funcional, além de introduzir a ideia de persistência de dados no navegador.

## Status do projeto

Projeto finalizado como exercício prático de JavaScript.

