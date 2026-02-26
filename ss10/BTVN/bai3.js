const players = [
  {
    name: "Messi",
    position: "Forward",
    age: 36,
    goals: 25,
    assists: 15,
    matches: 34,
  },
  {
    name: "Ronaldo",
    position: "Forward",
    age: 39,
    goals: 30,
    assists: 10,
    matches: 38,
  },
  {
    name: "Neymar",
    position: "Forward",
    age: 32,
    goals: 18,
    assists: 20,
    matches: 32,
  },
  {
    name: "De Bruyne",
    position: "Midfielder",
    age: 33,
    goals: 8,
    assists: 25,
    matches: 35,
  },
  {
    name: "Kante",
    position: "Midfielder",
    age: 33,
    goals: 2,
    assists: 5,
    matches: 36,
  },
  {
    name: "Van Dijk",
    position: "Defender",
    age: 33,
    goals: 5,
    assists: 3,
    matches: 33,
  },
  {
    name: "Alisson",
    position: "Goalkeeper",
    age: 31,
    goals: 0,
    assists: 1,
    matches: 37,
  },
];

const getFilteredTotalGoals = (minGoals, teamPlayers) => {
  // dùng filter để có thể duyệt theo điều kiện
  const min = teamPlayers.filter((player) => player.goals >= minGoals);
  // dùng reduce để tính tổng các bàn thắng của cầu thủ mà filter đã duyệt
  const sum = min.reduce((Sum, player) => Sum + player.goals, 0);
  return sum;
};

console.log(
  `tổng bàn thắng của các cầu thủ đạt chỉ tiêu là : ${getFilteredTotalGoals(5, players)} `,
);
console.log(
  `tổng bàn thắng của các cầu thủ không đạt chỉ tiêu là : ${getFilteredTotalGoals(50, players)} `,
);
