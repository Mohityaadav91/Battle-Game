(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  root.TowerBattleLogic = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Starting position: two towers each, with neutral towers in the middle.
  function createGame() {
    return {
      tick: 0,
      winner: null,
      towers: [
        { id: 1, owner: "player", troops: 42, x: 14, y: 72, level: 2 },
        { id: 2, owner: "player", troops: 28, x: 28, y: 38, level: 1 },
        { id: 3, owner: "neutral", troops: 18, x: 50, y: 58, level: 1 },
        { id: 4, owner: "neutral", troops: 24, x: 52, y: 24, level: 2 },
        { id: 5, owner: "enemy", troops: 30, x: 74, y: 38, level: 1 },
        { id: 6, owner: "enemy", troops: 44, x: 88, y: 72, level: 2 },
      ],
      squads: [],
    };
  }

  function sendTroops(game, fromId, toId, owner) {
    const from = game.towers.find((t) => t.id === fromId);
    const to = game.towers.find((t) => t.id === toId);
    if (!from || !to || from === to || from.owner !== owner || game.winner) return null;
    // Sending half keeps some defence behind instead of emptying the tower.
    const count = Math.floor(from.troops / 2);
    if (count < 1) return null;
    from.troops -= count;
    const squad = { id: Date.now() + Math.random(), owner, count, fromId, toId, progress: 0 };
    game.squads.push(squad);
    return squad;
  }

  function arrive(game, squad) {
    const target = game.towers.find((t) => t.id === squad.toId);
    if (!target) return;
    if (target.owner === squad.owner) {
      target.troops += squad.count;
    } else if (squad.count > target.troops) {
      target.owner = squad.owner;
      target.troops = squad.count - target.troops;
    } else {
      target.troops -= squad.count;
    }
  }

  function step(game, dt = 1) {
    if (game.winner) return game;
    game.tick += dt;
    for (const tower of game.towers) {
      if (tower.owner !== "neutral") {
        tower.troops = Math.min(99, tower.troops + dt * (0.35 + tower.level * 0.18));
      }
    }
    for (const squad of game.squads) {
      squad.progress += dt * 0.34;
      if (squad.progress >= 1) arrive(game, squad);
    }
    game.squads = game.squads.filter((s) => s.progress < 1);
    const owners = new Set(game.towers.map((t) => t.owner));
    const activeSquads = new Set(game.squads.map((s) => s.owner));
    if (!owners.has("enemy") && !activeSquads.has("enemy")) game.winner = "player";
    if (!owners.has("player") && !activeSquads.has("player")) game.winner = "enemy";
    return game;
  }

  // Simple AI for now: use the strongest enemy tower and attack a weak target.
  function enemyMove(game) {
    const mine = game.towers.filter((t) => t.owner === "enemy").sort((a, b) => b.troops - a.troops)[0];
    if (!mine || mine.troops < 18) return null;
    const targets = game.towers
      .filter((t) => t.owner !== "enemy")
      .sort((a, b) => a.troops - b.troops);
    return targets.length ? sendTroops(game, mine.id, targets[0].id, "enemy") : null;
  }

  return { createGame, sendTroops, step, enemyMove };
});
