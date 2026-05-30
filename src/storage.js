const KEY = "chocolateman_best_score";

export function getBestScore() {
  const raw = localStorage.getItem(KEY);
  const num = Number(raw);
  return Number.isFinite(num) ? num : 0;
}

export function setBestScore(score) {
  const current = getBestScore();
  const best = Math.max(current, score);
  localStorage.setItem(KEY, String(best));
  return best;
}

export function buildLeaderboard(currentScore) {
  const bestLocal = getBestScore();
  const scores = [
    { name: "ChocoKing", score: 98450 },
    { name: "FriteHunter", score: 81200 },
    { name: "BelgianBoss", score: 75900 },
    { name: "Vous (meilleur)", score: bestLocal },
    { name: "Joueur", score: currentScore }
  ];

  return scores.sort((a, b) => b.score - a.score).slice(0, 4);
}
