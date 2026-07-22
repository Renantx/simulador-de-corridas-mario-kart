const BLOCK_ATTR = {
  RETA: "velocidade",
  CURVA: "manobrabilidade",
  CONFRONTO: "poder",
};

const BLOCK_LABEL = {
  RETA: "velocidade",
  CURVA: "manobrabilidade",
  CONFRONTO: "poder",
};

const TOTAL_ROUNDS = 5;

function rollDice() {
  return Math.floor(Math.random() * 6) + 1;
}

function getRandomBlock() {
  const blocks = ["RETA", "CURVA", "CONFRONTO"];
  return blocks[Math.floor(Math.random() * blocks.length)];
}

function getConfrontationItem() {
  return Math.random() < 0.5
    ? { nome: "casco", penalidade: 1, emoji: "🐢" }
    : { nome: "bomba", penalidade: 2, emoji: "💣" };
}

function shouldGainTurbo() {
  return Math.random() < 0.5;
}

function applyPenalty(player, amount) {
  const pontosPerdidos = Math.min(player.pontos, amount);
  player.pontos -= pontosPerdidos;
  return pontosPerdidos;
}

function logRollResult(characterName, block, diceResult, attribute) {
  console.log(
    `${characterName} 🎲 rolou um dado de ${block} ${diceResult} + ${attribute} = ${
      diceResult + attribute
    }`
  );
}

function logScore(character1, character2) {
  console.log(
    `Placar: ${character1.nome} ${character1.pontos} x ${character2.pontos} ${character2.nome}`
  );
}

function resolveSkillRound(character1, character2, block, dice1, dice2) {
  const attr = BLOCK_ATTR[block];
  const total1 = dice1 + character1[attr];
  const total2 = dice2 + character2[attr];

  logRollResult(character1.nome, BLOCK_LABEL[block], dice1, character1[attr]);
  logRollResult(character2.nome, BLOCK_LABEL[block], dice2, character2[attr]);

  if (total1 > total2) {
    console.log(`${character1.nome} marcou um ponto!`);
    character1.pontos++;
  } else if (total2 > total1) {
    console.log(`${character2.nome} marcou um ponto!`);
    character2.pontos++;
  } else {
    console.log("Empate! Nenhum ponto marcado");
  }
}

function resolveConfrontation(character1, character2, dice1, dice2) {
  const power1 = dice1 + character1.poder;
  const power2 = dice2 + character2.poder;
  const item = getConfrontationItem();

  console.log(`${character1.nome} confrontou com ${character2.nome}! 🥊`);
  console.log(`Item do confronto: ${item.nome} ${item.emoji} (-${item.penalidade} ponto(s))`);

  logRollResult(character1.nome, "poder", dice1, character1.poder);
  logRollResult(character2.nome, "poder", dice2, character2.poder);

  if (power1 === power2) {
    console.log("Confronto empatado! Nenhum ponto foi perdido");
    return;
  }

  const winner = power1 > power2 ? character1 : character2;
  const loser = power1 > power2 ? character2 : character1;
  const pontosPerdidos = applyPenalty(loser, item.penalidade);

  if (pontosPerdidos > 0) {
    console.log(
      `${winner.nome} venceu o confronto! ${loser.nome} perdeu ${pontosPerdidos} ponto(s) ${item.emoji}`
    );
  } else {
    console.log(
      `${winner.nome} venceu o confronto! ${loser.nome} já estava sem pontos`
    );
  }

  if (shouldGainTurbo()) {
    winner.pontos++;
    console.log(`${winner.nome} ativou o turbo e ganhou +1 ponto! 🚀`);
  }
}

async function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function playRaceEngine(character1, character2, options = {}) {
  const { delayMs = 800 } = options;

  for (let round = 1; round <= TOTAL_ROUNDS; round++) {
    console.log(`🏁 Rodada ${round}`);

    const block = getRandomBlock();
    console.log(`Bloco: ${block}`);

    const dice1 = rollDice();
    const dice2 = rollDice();

    if (block === "CONFRONTO") {
      resolveConfrontation(character1, character2, dice1, dice2);
    } else {
      resolveSkillRound(character1, character2, block, dice1, dice2);
    }

    logScore(character1, character2);
    console.log("-----------------------------");

    if (delayMs > 0 && round < TOTAL_ROUNDS) {
      await sleep(delayMs);
    }
  }
}

function declareWinner(character1, character2) {
  console.log("Resultado final:");
  console.log(`${character1.nome}: ${character1.pontos} ponto(s)`);
  console.log(`${character2.nome}: ${character2.pontos} ponto(s)`);

  if (character1.pontos > character2.pontos) {
    console.log(`\n${character1.nome} venceu a corrida! Parabéns! 🏆`);
  } else if (character2.pontos > character1.pontos) {
    console.log(`\n${character2.nome} venceu a corrida! Parabéns! 🏆`);
  } else {
    console.log("\nA corrida terminou em empate");
  }
}

module.exports = {
  BLOCK_ATTR,
  TOTAL_ROUNDS,
  rollDice,
  getRandomBlock,
  getConfrontationItem,
  shouldGainTurbo,
  applyPenalty,
  resolveSkillRound,
  resolveConfrontation,
  playRaceEngine,
  declareWinner,
  sleep,
};
