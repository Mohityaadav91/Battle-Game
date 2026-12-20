const assert = require("node:assert/strict");
const { createGame, sendTroops, step, enemyMove } = require("./game-logic");

const game = createGame();
assert.equal(game.towers.length, 6, "game starts with six towers");

const before = game.towers[0].troops;
const squad = sendTroops(game, 1, 3, "player");
assert.ok(squad, "player can send troops");
assert.equal(squad.count, Math.floor(before / 2));
assert.equal(game.towers[0].troops, before - squad.count);

for (let i = 0; i < 5; i++) step(game, 1);
assert.equal(game.squads.length, 0, "squad arrives and is removed");
assert.equal(game.towers.find((t) => t.id === 3).owner, "player", "strong squad captures neutral tower");

const aiGame = createGame();
aiGame.towers.find((t) => t.id === 6).troops = 60;
assert.ok(enemyMove(aiGame), "enemy AI makes a move when strong enough");

const winGame = createGame();
winGame.towers.forEach((t) => { if (t.owner === "enemy") t.owner = "player"; });
step(winGame, 0.1);
assert.equal(winGame.winner, "player", "winner is detected");

console.log("Tower Battle tests passed: setup, movement, capture, AI, and win detection.");
