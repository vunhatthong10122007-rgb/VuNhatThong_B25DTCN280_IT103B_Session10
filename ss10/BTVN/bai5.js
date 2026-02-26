const teamHistory = [
  {
    name: "Messi",
    position: "Forward",
    nationality: "Argentina",
    seasons: {
      "2022-2023": { matches: 34, goals: 21, assists: 14, yellowCards: 3 },
      "2023-2024": { matches: 32, goals: 25, assists: 15, yellowCards: 2 },
      "2024-2025": { matches: 28, goals: 18, assists: 12, yellowCards: 1 },
    },
  },
  {
    name: "Ronaldo",
    position: "Forward",
    nationality: "Portugal",
    seasons: {
      "2022-2023": { matches: 38, goals: 28, assists: 8, yellowCards: 5 },
      "2023-2024": { matches: 35, goals: 30, assists: 10, yellowCards: 4 },
      "2024-2025": { matches: 30, goals: 22, assists: 9, yellowCards: 3 },
    },
  },
];

const generatePlayerSeasonReport = (playerName, history) => {
  const player = history.find((p) => p.name === playerName);

  if (!player) {
    return `Không tìm thấy cầu thủ [${playerName}]`;
  }

  const seasonNames = Object.keys(player.seasons);

  const stats = seasonNames.reduce(
    (acc, seasonName) => {
      const currentSeason = player.seasons[seasonName];

      acc.totalMatches = acc.totalMatches + currentSeason.matches;
      acc.totalGoals = acc.totalGoals + currentSeason.goals;
      acc.totalAssists = acc.totalAssists + currentSeason.assists;
      acc.totalYellowCards = acc.totalYellowCards + currentSeason.yellowCards;

      if (acc.bestSeason === null) {
        acc.bestSeason = {
          season: seasonName,
          goals: currentSeason.goals,
          assists: currentSeason.assists,
        };
      } else {
        if (currentSeason.goals > acc.bestSeason.goals) {
          acc.bestSeason = {
            season: seasonName,
            goals: currentSeason.goals,
            assists: currentSeason.assists,
          };
        } else if (currentSeason.goals === acc.bestSeason.goals) {
          if (currentSeason.assists > acc.bestSeason.assists) {
            acc.bestSeason = {
              season: seasonName,
              goals: currentSeason.goals,
              assists: currentSeason.assists,
            };
          }
        }
      }

      return acc;
    },
    {
      totalMatches: 0,
      totalGoals: 0,
      totalAssists: 0,
      totalYellowCards: 0,
      bestSeason: null,
    },
  );

  return {
    name: player.name,
    position: player.position,
    nationality: player.nationality,
    careerStats: {
      totalMatches: stats.totalMatches,
      totalGoals: stats.totalGoals,
      totalAssists: stats.totalAssists,
      totalYellowCards: stats.totalYellowCards,
      averageGoalsPerMatch: parseFloat(
        (stats.totalGoals / stats.totalMatches).toFixed(2),
      ),
      averageAssistsPerMatch: parseFloat(
        (stats.totalAssists / stats.totalMatches).toFixed(2),
      ),
      bestSeason: stats.bestSeason,
    },
  };
};

console.log(generatePlayerSeasonReport("Messi", teamHistory));
