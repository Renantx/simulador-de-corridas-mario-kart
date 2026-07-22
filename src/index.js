const readline = require("readline");
const {
  characters,
  createPlayer,
  getCharacterByName,
  getRandomCharacters,
} = require("./characters");
const { playRaceEngine, declareWinner } = require("./engine");

function createInterface() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

function ask(rl, question) {
  return new Promise((resolve) => rl.question(question, resolve));
}

function listCharacters() {
  console.log("\nPersonagens disponíveis:\n");
  characters.forEach((character, index) => {
    console.log(
      `  ${index + 1}. ${character.nome} | Vel: ${character.velocidade} | Man: ${character.manobrabilidade} | Pod: ${character.poder}`
    );
  });
  console.log("");
}

async function chooseCharacter(rl, label, excludedName = null) {
  while (true) {
    const answer = (await ask(rl, `${label} (número, nome ou "aleatorio"): `))
      .trim()
      .toLowerCase();

    if (answer === "aleatorio" || answer === "a") {
      const available = characters.filter((c) => c.nome !== excludedName);
      const pick = available[Math.floor(Math.random() * available.length)];
      return createPlayer(pick);
    }

    const byIndex = Number.parseInt(answer, 10);
    if (!Number.isNaN(byIndex) && byIndex >= 1 && byIndex <= characters.length) {
      const pick = characters[byIndex - 1];
      if (pick.nome === excludedName) {
        console.log("Escolha um personagem diferente do primeiro.\n");
        continue;
      }
      return createPlayer(pick);
    }

    const byName = getCharacterByName(answer);
    if (byName) {
      if (byName.nome === excludedName) {
        console.log("Escolha um personagem diferente do primeiro.\n");
        continue;
      }
      return createPlayer(byName);
    }

    console.log('Opção inválida. Use o número, o nome ou digite "aleatorio".\n');
  }
}

async function selectPlayers(rl) {
  console.log("Como deseja escolher os competidores?");
  console.log("  1. Escolher manualmente");
  console.log("  2. Sortear automaticamente");
  console.log("  3. Usar padrão (Mario vs Luigi)\n");

  const mode = (await ask(rl, "Opção [1/2/3]: ")).trim();

  if (mode === "2") {
    return getRandomCharacters(2);
  }

  if (mode === "3" || mode === "") {
    return [
      createPlayer(getCharacterByName("Mario")),
      createPlayer(getCharacterByName("Luigi")),
    ];
  }

  listCharacters();
  const player1 = await chooseCharacter(rl, "Jogador 1");
  const player2 = await chooseCharacter(rl, "Jogador 2", player1.nome);
  return [player1, player2];
}

async function main() {
  const rl = createInterface();

  console.log("========================================");
  console.log("     🏎️  Mario Kart.JS - Corrida");
  console.log("========================================\n");

  const [player1, player2] = await selectPlayers(rl);
  rl.close();

  console.log(
    `\n🏁🚨 Corrida entre ${player1.nome} e ${player2.nome} começando...\n`
  );

  await playRaceEngine(player1, player2);
  declareWinner(player1, player2);
}

main().catch((error) => {
  console.error("Erro ao executar a corrida:", error);
  process.exit(1);
});
