export default class Player {
  static MAX_NAME_LENGTH = 12;

  #score = 0; 
  #history = []; 

  constructor(name, team = "none") {
    if (typeof name !== "string" || name.trim() === "") {
      throw new Error("Player name is required");
    }
    this.name = name.trim().slice(0, Player.MAX_NAME_LENGTH).trim();
    this.team = team;
  }

  get score() {
    return this.#score;
  }

  addPoints(points) {
    if (!Number.isInteger(points)) {
      throw new Error(`Points must be a whole number, got ${points}`);
    }
    this.#score = Math.max(0, this.#score + points); 
    this.#history.push(points);
  }

  get roundsPlayed() {
    return this.#history.length;
  }

  get bestRound() {
    return this.#history.length ? Math.max(...this.#history) : 0;
  }

  reset() {
    this.#score = 0;
    this.#history = [];
  }

  toJSON() {
    return { name: this.name, team: this.team, score: this.#score };
  }
}
