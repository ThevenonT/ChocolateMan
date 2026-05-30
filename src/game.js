import { Input } from "./input.js";
import { Player } from "./player.js";
import { Enemy } from "./enemy.js";
import { createLevelOne } from "./level.js";
import { intersects, resolvePlatformCollision } from "./collision.js";
import { UI } from "./ui.js";
import { buildLeaderboard, setBestScore } from "./storage.js";

const canvas = document.getElementById("game-canvas");
const ctx = canvas.getContext("2d");

const input = new Input();
const ui = new UI();
input.bindMobileControls(ui.mobileControls);

let state = "title";
let score = 0;
let comboTimer = 0;
let timeLeft = 180;
let cameraX = 0;

let level;
let player;
let enemies = [];

function resetGame() {
  level = createLevelOne();
  player = new Player(level.spawn);
  enemies = level.enemies.map((e) => new Enemy(e.x, e.y, e.patrolMin, e.patrolMax));

  state = "playing";
  score = 0;
  comboTimer = 0;
  timeLeft = level.timeLimit;
  cameraX = 0;
  ui.setOverlay("none");
  ui.showHud(true);
}

function addScore(points) {
  score += points;
}

function damagePlayer() {
  if (player.invincibleTimer > 0) return;
  player.lives -= 1;
  player.invincibleTimer = 1.2;

  if (player.lives <= 0) {
    endGame(false);
    return;
  }

  player.x = Math.max(level.spawn.x, player.x - 80);
  player.y = level.spawn.y;
  player.vx = 0;
  player.vy = 0;
}

function endGame(win) {
  state = win ? "win" : "lose";
  const finalScore = score;
  setBestScore(finalScore);
  const board = buildLeaderboard(finalScore);
  ui.showHud(false);
  if (win) ui.showWin(finalScore, board);
  else ui.showLose(finalScore, board);
}

function update(dt) {
  if (state !== "playing") return;

  if (input.consumePause()) {
    state = "pause";
    ui.setOverlay("pause");
    return;
  }

  timeLeft -= dt;
  if (timeLeft <= 0) {
    endGame(false);
    return;
  }

  if (comboTimer > 0) comboTimer -= dt;

  const previousY = player.y;
  player.update(dt, input);
  resolvePlatformCollision(player, level.platforms, previousY);

  player.x = Math.max(0, Math.min(level.width - player.width, player.x));

  if (input.attackPressed && player.canAttack()) {
    player.useAttack();
  }

  if (player.y > canvas.height + 200) {
    damagePlayer();
  }

  for (const enemy of enemies) {
    if (enemy.dead) continue;

    const prevEnemyY = enemy.y;
    enemy.update(dt);
    resolvePlatformCollision(enemy, level.platforms, prevEnemyY);

    const attackHitbox = player.getAttackHitbox();
    if (attackHitbox && intersects(enemy, attackHitbox)) {
      enemy.dead = true;
      const combo = comboTimer > 0 ? 2 : 1;
      comboTimer = 0.5;
      addScore(100 * combo);
      if (level.flameGate.active) level.flameGate.active = false;
      continue;
    }

    if (!intersects(player, enemy)) continue;

    const stomp = player.vy > 0 && player.y + player.height - 8 < enemy.y + 8;
    if (stomp) {
      enemy.dead = true;
      player.vy = -280;
      addScore(100);
      continue;
    }

    damagePlayer();
  }

  for (const c of level.coins) {
    if (c.collected) continue;
    if (intersects(player, c)) {
      c.collected = true;
      addScore(c.rare ? 50 : 10);
    }
  }

  if (!level.hotChocolate.collected && intersects(player, level.hotChocolate)) {
    level.hotChocolate.collected = true;
    player.unlockFlame();
  }

  if (level.flameGate.active && intersects(player, level.flameGate)) {
    player.x = level.flameGate.x - player.width - 2;
  }

  if (intersects(player, level.exit)) {
    const timeBonus = Math.floor(timeLeft);
    const lifeBonus = player.lives * 250;
    addScore(500 + timeBonus + lifeBonus);
    endGame(true);
    return;
  }

  cameraX = Math.max(0, Math.min(level.width - canvas.width, player.x - canvas.width * 0.35));

  ui.updateHud({
    score,
    lives: player.lives,
    flameCharge: player.flameCharge,
    time: timeLeft
  });
}

function drawBackground() {
  ctx.fillStyle = "#7cc8ff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#a8572c";
  for (let i = 0; i < 9; i += 1) {
    const x = (i * 180 - (cameraX * 0.35) % 180) | 0;
    ctx.fillRect(x, 250, 120, 240);
    ctx.fillStyle = "#6f3418";
    ctx.fillRect(x + 18, 290, 20, 20);
    ctx.fillRect(x + 76, 290, 20, 20);
    ctx.fillStyle = "#a8572c";
  }

  ctx.fillStyle = "#000";
  ctx.fillRect(40 - (cameraX * 0.3) % 500, 230, 10, 50);
  ctx.fillStyle = "#ffd400";
  ctx.fillRect(50 - (cameraX * 0.3) % 500, 230, 10, 50);
  ctx.fillStyle = "#d21f26";
  ctx.fillRect(60 - (cameraX * 0.3) % 500, 230, 10, 50);
}

function drawPlatforms() {
  for (const p of level.platforms) {
    const x = Math.floor(p.x - cameraX);
    if (x + p.width < 0 || x > canvas.width) continue;

    ctx.fillStyle = p.style === "street" ? "#6b6b6b" : "#8f4f2d";
    ctx.fillRect(x, p.y, p.width, p.height);

    ctx.fillStyle = p.style === "street" ? "#8a8a8a" : "#a66543";
    for (let px = 0; px < p.width; px += 22) {
      ctx.fillRect(x + px + 2, p.y + 2, 18, 6);
    }
  }
}

function drawCoins() {
  for (const c of level.coins) {
    if (c.collected) continue;
    const x = c.x - cameraX;
    ctx.fillStyle = c.rare ? "#ffd870" : "#6f3c1b";
    ctx.beginPath();
    ctx.arc(x + 7, c.y + 7, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffefb0";
    ctx.fillRect(x + 4, c.y + 3, 3, 2);
  }
}

function drawHotChocolate() {
  if (level.hotChocolate.collected) return;
  const c = level.hotChocolate;
  const x = c.x - cameraX;

  ctx.fillStyle = "#e4e4e4";
  ctx.fillRect(x + 2, c.y + 8, 16, 16);
  ctx.fillRect(x + 17, c.y + 11, 4, 8);
  ctx.fillStyle = "#5c3118";
  ctx.fillRect(x + 3, c.y + 10, 14, 8);
  ctx.fillStyle = "#ffffffaa";
  ctx.fillRect(x + 5, c.y + 2, 2, 6);
  ctx.fillRect(x + 10, c.y, 2, 6);
}

function drawGateAndExit() {
  if (level.flameGate.active) {
    const g = level.flameGate;
    ctx.fillStyle = "#2c1a0f";
    ctx.fillRect(g.x - cameraX, g.y, g.width, g.height);
    ctx.fillStyle = "#ff6a00";
    ctx.fillRect(g.x + 8 - cameraX, g.y + 8, 20, 34);
  }

  const e = level.exit;
  ctx.fillStyle = "#20334f";
  ctx.fillRect(e.x - cameraX, e.y, e.width, e.height);
  ctx.fillStyle = "#ffe083";
  ctx.fillRect(e.x + 8 - cameraX, e.y + 9, 34, 8);
}

function draw() {
  if (!level || !player) return;

  drawBackground();
  drawPlatforms();
  drawCoins();
  drawHotChocolate();
  drawGateAndExit();

  for (const enemy of enemies) enemy.draw(ctx, cameraX);
  player.draw(ctx, cameraX);
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.033, (now - last) / 1000);
  last = now;

  if (state === "pause" && input.consumePause()) {
    state = "playing";
    ui.setOverlay("none");
  }

  update(dt);
  draw();
  requestAnimationFrame(loop);
}

ui.playBtn.addEventListener("click", resetGame);
ui.replayWin.addEventListener("click", resetGame);
ui.replayLose.addEventListener("click", resetGame);

ui.setOverlay("title");
ui.showHud(false);
requestAnimationFrame(loop);
