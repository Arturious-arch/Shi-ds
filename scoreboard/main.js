import Scoreboard from "./scoreboard.js";
import { printBoard, printTeams } from "./display.js";
import { saveBoard, loadData } from "./storage.js";

const board = new Scoreboard("Faculty Quiz Night");

board.addPlayer("Aya", "Falcons");
board.addPlayer("Bilal", "Eagles");
board.addPlayer("Rania", "Falcons");
board.addPlayer("Tarek", "Eagles");

board.award("Aya", 30);
board.award("Bilal", 45);
board.award("rania", 30);
board.award("Tarek", 10);
board.award("Tarek", 35);

try {
  board.addPlayer("Aya", "Eagles"); 
} catch (err) {
  console.log("Error:", err.message);
}

try {
  board.award("Omar", 5);
} catch (err) {
  console.log("Error:", err.message);
}
console.log("Still running, players:", board.size);
printBoard(board);
printTeams(board);

saveBoard(board);
console.log(loadData("missing.json"));