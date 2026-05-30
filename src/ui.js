export class UI {
  constructor() {
    this.title = document.getElementById("title-screen");
    this.hud = document.getElementById("hud");
    this.pause = document.getElementById("pause-screen");
    this.win = document.getElementById("win-screen");
    this.lose = document.getElementById("gameover-screen");
    this.mobileControls = document.getElementById("mobile-controls");

    this.score = document.getElementById("hud-score");
    this.lives = document.getElementById("hud-lives");
    this.flame = document.getElementById("hud-flame");
    this.time = document.getElementById("hud-time");

    this.winScore = document.getElementById("win-score");
    this.loseScore = document.getElementById("lose-score");
    this.leaderboard = document.getElementById("leaderboard");
    this.leaderboardLose = document.getElementById("leaderboard-lose");

    this.playBtn = document.getElementById("play-btn");
    this.replayWin = document.getElementById("replay-win");
    this.replayLose = document.getElementById("replay-lose");
  }

  showHud(show) {
    this.hud.classList.toggle("hidden", !show);
    const mobile = window.matchMedia("(max-width: 800px)").matches;
    this.mobileControls.classList.toggle("hidden", !show || !mobile);
  }

  setOverlay(state) {
    this.title.classList.toggle("active", state === "title");
    this.title.classList.toggle("hidden", state !== "title");
    this.pause.classList.toggle("hidden", state !== "pause");
    this.win.classList.toggle("hidden", state !== "win");
    this.lose.classList.toggle("hidden", state !== "lose");
  }

  updateHud({ score, lives, flameCharge, time }) {
    this.score.textContent = String(score);
    this.lives.textContent = String(lives);
    this.flame.textContent = `${Math.round(flameCharge)}%`;
    this.time.textContent = String(Math.max(0, Math.ceil(time)));
  }

  renderLeaderboard(el, entries) {
    el.innerHTML = entries
      .map((entry, index) => `${index + 1}. ${entry.name} — ${entry.score}`)
      .join("<br>");
  }

  showWin(score, leaderboard) {
    this.winScore.textContent = String(score);
    this.renderLeaderboard(this.leaderboard, leaderboard);
    this.setOverlay("win");
  }

  showLose(score, leaderboard) {
    this.loseScore.textContent = String(score);
    this.renderLeaderboard(this.leaderboardLose, leaderboard);
    this.setOverlay("lose");
  }
}
