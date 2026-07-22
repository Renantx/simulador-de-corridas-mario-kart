const assert = require("assert");
const {
  characters,
  createPlayer,
  getCharacterByName,
  getRandomCharacters,
} = require("../src/characters");
const {
  rollDice,
  getRandomBlock,
  getConfrontationItem,
  applyPenalty,
  BLOCK_ATTR,
  TOTAL_ROUNDS,
} = require("../src/engine");

function testCharactersCatalog() {
  assert.strictEqual(characters.length, 6, "deve ter 6 personagens");
  assert.ok(getCharacterByName("Mario"), "Mario deve existir");
  assert.ok(getCharacterByName("peach"), "busca deve ser case-insensitive");
  assert.strictEqual(getCharacterByName("Inexistente"), undefined);

  const player = createPlayer(getCharacterByName("Luigi"));
  assert.strictEqual(player.pontos, 0);
  assert.strictEqual(player.nome, "Luigi");

  const randomPair = getRandomCharacters(2);
  assert.strictEqual(randomPair.length, 2);
  assert.notStrictEqual(randomPair[0].nome, randomPair[1].nome);
}

function testDiceAndBlocks() {
  for (let i = 0; i < 50; i++) {
    const dice = rollDice();
    assert.ok(dice >= 1 && dice <= 6, `dado inválido: ${dice}`);
  }

  const seen = new Set();
  for (let i = 0; i < 100; i++) {
    seen.add(getRandomBlock());
  }
  assert.deepStrictEqual(
    [...seen].sort(),
    ["CONFRONTO", "CURVA", "RETA"],
    "blocos devem cobrir os 3 tipos"
  );
}

function testConfrontationItems() {
  const seen = new Set();
  for (let i = 0; i < 50; i++) {
    const item = getConfrontationItem();
    assert.ok(["casco", "bomba"].includes(item.nome));
    assert.ok([1, 2].includes(item.penalidade));
    seen.add(item.nome);
  }
  assert.ok(seen.has("casco"));
  assert.ok(seen.has("bomba"));
}

function testPenaltyClamp() {
  const player = { nome: "Teste", pontos: 1 };
  const lost = applyPenalty(player, 2);
  assert.strictEqual(lost, 1);
  assert.strictEqual(player.pontos, 0);

  const lostAgain = applyPenalty(player, 1);
  assert.strictEqual(lostAgain, 0);
  assert.strictEqual(player.pontos, 0);
}

function testEngineConstants() {
  assert.strictEqual(TOTAL_ROUNDS, 5);
  assert.strictEqual(BLOCK_ATTR.RETA, "velocidade");
  assert.strictEqual(BLOCK_ATTR.CURVA, "manobrabilidade");
  assert.strictEqual(BLOCK_ATTR.CONFRONTO, "poder");
}

function run() {
  const tests = [
    testCharactersCatalog,
    testDiceAndBlocks,
    testConfrontationItems,
    testPenaltyClamp,
    testEngineConstants,
  ];

  let passed = 0;
  for (const test of tests) {
    test();
    passed++;
    console.log(`✓ ${test.name}`);
  }

  console.log(`\n${passed}/${tests.length} testes passando`);
}

run();
