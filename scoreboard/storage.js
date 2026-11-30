import { writeFileSync, readFileSync, existsSync } from "fs";

export function saveBoard(board, file = "scoreboard.json") {
  writeFileSync(file, JSON.stringify(board, null, 2));
}

export function loadData(file = "scoreboard.json") {
  if (!existsSync(file)) return null;
  return JSON.parse(readFileSync(file, "utf8"));
}
