const characters = [
  {
    nome: "Mario",
    velocidade: 4,
    manobrabilidade: 3,
    poder: 3,
  },
  {
    nome: "Peach",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 2,
  },
  {
    nome: "Yoshi",
    velocidade: 2,
    manobrabilidade: 4,
    poder: 3,
  },
  {
    nome: "Bowser",
    velocidade: 5,
    manobrabilidade: 2,
    poder: 5,
  },
  {
    nome: "Luigi",
    velocidade: 3,
    manobrabilidade: 4,
    poder: 4,
  },
  {
    nome: "Donkey Kong",
    velocidade: 2,
    manobrabilidade: 2,
    poder: 5,
  },
];

function createPlayer(character) {
  return {
    ...character,
    pontos: 0,
  };
}

function getCharacterByName(name) {
  return characters.find(
    (character) => character.nome.toLowerCase() === name.toLowerCase()
  );
}

function getRandomCharacters(count = 2) {
  const shuffled = [...characters].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map(createPlayer);
}

module.exports = {
  characters,
  createPlayer,
  getCharacterByName,
  getRandomCharacters,
};
