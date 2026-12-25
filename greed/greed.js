export default function score(dice) {
  let score = 0
  const scoreMap = {
    1: {
      tripleScore: 1000,
      singleScore: 100,
    },
    2: {
      tripleScore: 200,
    },
    3: {
      tripleScore: 300,
    },
    4: {
      tripleScore: 400,
    },
    5: {
      tripleScore: 500,
      singleScore: 50,
    },
    6: {
      tripleScore: 600,
    },
  };
  const counts = dice.reduce((acc, curr) => {
    acc[curr] = acc[curr] ? acc[curr] += 1 : 1;
    return acc
  }, {})
  for (let number in counts) {
    if (counts[number] >= 3) {
      score += scoreMap[number].tripleScore;
      counts[number] -= 3;
    }
    score += counts[number] * scoreMap[number].singleScore || 0
  }
  return score;
}

export { score };
