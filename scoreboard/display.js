import chalk from "chalk";

const MEDALS = [
  chalk.yellow("1st"),
  chalk.gray("2nd"),
  chalk.hex("#cd7f32")("3rd"),
];

export function printBoard(board) {
  console.log(chalk.bold.underline(`\n${board.title}\n`));
  board.ranking.forEach((p, i) => {
    const place = MEDALS[i] ?? chalk.dim(`${i + 1}th`);
    const name = p.name.padEnd(12);
    const bar = chalk.green("█".repeat(Math.round(p.score / 5)));
    console.log(`${place} ${name} ${String(p.score).padStart(4)} ${bar}`);
  });
}

export function printTeams(board) {
  const totals = board.teamTotals();
  const [bestTeam] = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  console.log(chalk.cyan(`\nWinning team: ${bestTeam[0]} with ${bestTeam[1]} points`));
}
