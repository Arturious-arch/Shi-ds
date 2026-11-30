
import Player from "./player.js";

export default class Scoreboard {
  #players = [];

  constructor(title) {
    this.title = title;
  }

  addPlayer(name, team) {
    if (this.findPlayer(name)) {
      throw new Error(`Player "${name}" already exists`);
    }
    const player = new Player(name, team);
    this.#players.push(player);
    return player;
  }

  findPlayer(name) {
    return this.#players.find(
      p => p.name.toLowerCase() === name.toLowerCase());
  }

  award(name, points) {
    const player = this.findPlayer(name);
    if (!player) throw new Error(`No player called "${name}"`);
    player.addPoints(points);
  }

  get size() {
    return this.#players.length;
  }

  get ranking() {
    return [...this.#players].sort(
      (a, b) => b.score - a.score || a.name.localeCompare(b.name));
  }

  get leader() {
    return this.ranking[0];
  }

  teamTotals() {
    return this.#players.reduce((totals, p) => {
      totals[p.team] = (totals[p.team] || 0) + p.score;
      return totals;
    }, {});
  }

  removePlayer(name) {
    const index = this.#players.findIndex(
      p => p.name.toLowerCase() === name.toLowerCase());
    if (index === -1) throw new Error(`No player called "${name}"`);
    this.#players.splice(index, 1);
  }

  resetAll() {
    this.#players.forEach(p => p.reset());
  }

  toJSON() {
    return { title: this.title, players: this.#players };
  }

  static fromJSON(data) {
    const board = new Scoreboard(data.title);
    for (const saved of data.players) {
      const player = board.addPlayer(saved.name, saved.team);
      if (saved.score > 0) player.addPoints(saved.score);
    }
    return board;
  }
}
