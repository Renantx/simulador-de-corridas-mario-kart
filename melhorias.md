# Melhorias aplicadas — Mario Kart.JS

## Descrição

Simulador de corridas Mario Kart em Node.js, evoluído a partir do desafio da DIO. A aplicação mantém as regras originais (5 rodadas, blocos de reta, curva e confronto, dados e atributos) e ganhou organização modular, catálogo completo de personagens, menu interativo no terminal, mecânicas extras de confronto (casco, bomba e turbo), placar parcial entre rodadas e testes automatizados das regras principais.

**Versão curta (README / LinkedIn):**  
Simulador de Mario Kart em Node.js com seleção de personagens, mecânicas extras de confronto e código modular com testes.

**Versão para entrega / portfólio:**  
Projeto de lógica de jogo baseado no desafio Mario Kart.JS da DIO. Implementei a corrida entre dois personagens com blocos aleatórios e pontuação por atributos, e aprofundei a solução com refatoração em módulos (`characters`, `engine`, `index`), UX no terminal, itens de confronto (casco/bomba/turbo) e cobertura de testes das regras centrais.

---

## Estrutura do projeto

| Arquivo | Responsabilidade |
|---|---|
| `src/characters.js` | Catálogo de personagens e criação de jogadores |
| `src/engine.js` | Regras da corrida, dados, blocos e pontuação |
| `src/index.js` | Menu interativo e ponto de entrada |
| `src/test.js` | Testes básicos das regras e utilitários |

### Como executar

```bash
npm start
npm test
```

---

## 1. Catálogo completo de personagens

Todos os personagens do README estão disponíveis:

- Mario, Peach, Yoshi, Bowser, Luigi e Donkey Kong
- Cada um com `velocidade`, `manobrabilidade` e `poder`
- Funções auxiliares: `createPlayer`, `getCharacterByName`, `getRandomCharacters`

No menu inicial é possível:

1. Escolher manualmente (número, nome ou `aleatorio`)
2. Sortear automaticamente os dois competidores
3. Usar o padrão Mario vs Luigi

---

## 2. Extras do confronto (`extras.md`)

Implementados na resolução de `CONFRONTO`:

| Item | Efeito |
|---|---|
| **Casco** 🐢 | Perdedor perde 1 ponto |
| **Bomba** 💣 | Perdedor perde 2 pontos |
| **Turbo** 🚀 | Vencedor tem 50% de chance de ganhar +1 ponto |

A penalidade respeita a regra de não zerar abaixo de zero: só remove o que o jogador realmente tem.

---

## 3. Lógica de blocos sem duplicação

Mapa único de atributo por bloco:

```js
const BLOCK_ATTR = {
  RETA: "velocidade",
  CURVA: "manobrabilidade",
  CONFRONTO: "poder",
};
```

- RETA/CURVA usam `resolveSkillRound`
- CONFRONTO usa `resolveConfrontation`
- Empates em reta/curva agora exibem: *"Empate! Nenhum ponto marcado"*

---

## 4. Funções síncronas onde faz sentido

Removido `async` desnecessário de:

- `rollDice`
- `getRandomBlock`
- `logRollResult`

`async` permanece apenas onde há espera real (`sleep` entre rodadas e o fluxo do menu/`main`).

---

## 5. Probabilidade igual entre blocos

Antes: faixas `0.33` / `0.66` (confronto levemente mais comum).

Agora:

```js
const blocks = ["RETA", "CURVA", "CONFRONTO"];
return blocks[Math.floor(Math.random() * blocks.length)];
```

Cada bloco tem 1/3 de chance.

---

## 6. Propriedades em camelCase

| Antes | Depois |
|---|---|
| `NOME` | `nome` |
| `VELOCIDADE` | `velocidade` |
| `MANOBRABILIDADE` | `manobrabilidade` |
| `PODER` | `poder` |
| `PONTOS` | `pontos` |

---

## 7. Experiência no terminal

- Banner inicial da corrida
- Menu de seleção de personagens
- Delay entre rodadas (~800 ms) para acompanhar o placar
- Placar parcial após cada rodada
- Mensagens claras para empates, casco, bomba e turbo

---

## 8. `package.json` atualizado

- Nome: `mario-kart-js`
- Descrição do desafio
- Scripts:
  - `npm start` → executa a corrida
  - `npm test` → roda os testes

---

## 9. Testes básicos

Cobertura em `src/test.js`:

- Catálogo com 6 personagens e busca case-insensitive
- Dados sempre entre 1 e 6
- Blocos cobrindo RETA, CURVA e CONFRONTO
- Itens de confronto (casco/bomba)
- Clamp de pontuação (não fica negativo)
- Constantes da engine (5 rodadas e mapa de atributos)

---

## Regras do desafio (mantidas)

- Dois personagens disputam a corrida
- 5 rodadas com bloco aleatório
- RETA → dado + velocidade (vencedor +1 ponto)
- CURVA → dado + manobrabilidade (vencedor +1 ponto)
- CONFRONTO → dado + poder (perdedor perde pontos; sem pontuação negativa)
- Vence quem tiver mais pontos ao final
