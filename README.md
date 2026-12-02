# Desafio-Calculadora-de-Partidas-Rankeadas

# 🏆 Calculadora de Partidas Rankeadas

Este projeto foi desenvolvido como parte de um desafio de lógica de programação. O objetivo é criar uma função capaz de calcular o saldo de partidas rankeadas de um jogador e classificar o seu nível com base na quantidade de vitórias.

## 🚀 Tecnologias e Conceitos Utilizados

Para a construção deste projeto, foram aplicados os seguintes fundamentos da programação:
* **Variáveis:** Armazenamento da quantidade de vitórias, derrotas, saldo e nível do herói.
* **Operadores:** Operações matemáticas (subtração para o saldo) e operadores relacionais/lógicos.
* **Estruturas de Decisão:** Condicionais (`if/else`) para definir a classificação do nível.
* **Funções:** Encapsulamento da lógica de cálculo e retorno de resultados.

## 📋 Regras de Negócio

O saldo de rankeadas é obtido através do cálculo: `vitórias - derrotas`. 

A classificação do nível segue a tabela abaixo (baseada no número de vitórias):

| Quantidade de Vitórias | Nível |
| :--- | :--- |
| Menor que 10 | Ferro |
| Entre 11 e 20 | Bronze |
| Entre 21 e 50 | Prata |
| Entre 51 e 80 | Ouro |
| Entre 81 e 90 | Diamante |
| Entre 91 e 100 | Lendário |
| Maior ou igual a 101 | Imortal |

## 💻 Exemplo de Saída

Ao executar o código, o programa exibirá a seguinte mensagem no console:

```text
O Herói tem de saldo de {saldoVitorias} está no nível de {nivel}
```
