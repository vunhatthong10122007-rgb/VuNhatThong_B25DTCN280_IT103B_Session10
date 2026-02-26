const player = {
  name: "De Bruyne",
  position: "Midfielder",
  goals: 8,
  assists: 25,
  matchesPlayed: 35,
};
const addPerformanceScore = (p) => {
  const performancePerMatch = +(
    (p.goals + p.assists) /
    p.matchesPlayed
  ).toFixed(2);
  p.addPerformanceScore = performancePerMatch;
  if (p.performancePerMatch >= 1.0) {
    p.isKeyPlayer = true;
  } else {
    p.isKeyPlayer = false;
  }
  console.log(p);
};

addPerformanceScore(player);
