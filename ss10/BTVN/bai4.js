const players = [
  { name: "Messi", years: 18, salary: 100 },
  { name: "Ronaldo", years: 20, salary: 95 },
  { name: "Neymar", years: 12, salary: 90 },
  { name: "Mbappe", years: 7, salary: 85 },
  { name: "Haaland", years: 5, salary: 80 },
  { name: "Modric", years: 22, salary: 70 },
  { name: "Benzema", years: 19, salary: 75 },
];

const analyzeSalary = (minYears, teamPlayers) => {
  const filtered = teamPlayers.filter((p) => p.years >= minYears);

  if (filtered.length === 0) {
    return { totalSalary: 0, highestPaid: null, lowestPaid: null };
  }

  const totalSalary = filtered.reduce((sum, p) => {
    return sum + p.salary;
  }, 0);

  const highestPaid = filtered.reduce((max, p) => {
    if (p.salary > max.salary) {
      return p;
    } else {
      return max;
    }
  }, filtered[0]);

  const lowestPaid = filtered.reduce((min, p) => {
    if (p.salary < min.salary) {
      return p;
    } else {
      return min;
    }
  }, filtered[0]);

  return {
    totalSalary: totalSalary,
    highestPaid: highestPaid,
    lowestPaid: lowestPaid,
  };
};

console.log(analyzeSalary(10, players));
console.log(analyzeSalary(30, players));
