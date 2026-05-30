const worlds = [
  { id: "1-1", name: "La Rue Chocolatiere" },
  { id: "1-2", name: "La Friterie Enragee" },
  { id: "1-3", name: "Les Toits de Bruxelles" },
  { id: "1-4", name: "Les Canaux de Bruges" },
  { id: "1-5", name: "Le Chateau du Roi Patator" }
];

function coin(x, y, rare = false) {
  return { x, y, width: 14, height: 14, collected: false, rare };
}

export function getWorlds() {
  return worlds;
}

export function createLevelOne() {
  const platforms = [
    { x: 0, y: 490, width: 2400, height: 60, style: "street" },
    { x: 220, y: 420, width: 150, height: 18, style: "brick" },
    { x: 460, y: 370, width: 130, height: 18, style: "brick" },
    { x: 680, y: 320, width: 120, height: 18, style: "brick" },
    { x: 950, y: 430, width: 140, height: 18, style: "brick" },
    { x: 1200, y: 370, width: 150, height: 18, style: "brick" },
    { x: 1490, y: 340, width: 140, height: 18, style: "brick" },
    { x: 1760, y: 310, width: 140, height: 18, style: "brick" },
    { x: 2050, y: 390, width: 150, height: 18, style: "brick" }
  ];

  const coins = [
    coin(130, 455), coin(180, 455), coin(230, 455), coin(280, 455),
    coin(260, 385), coin(320, 385), coin(510, 335), coin(560, 335),
    coin(710, 285), coin(760, 285), coin(990, 395), coin(1040, 395),
    coin(1240, 335), coin(1290, 335), coin(1335, 335),
    coin(1530, 305, true), coin(1600, 305), coin(1800, 275),
    coin(1860, 275), coin(2100, 355, true)
  ];

  const enemies = [
    { x: 530, y: 466, patrolMin: 450, patrolMax: 740 },
    { x: 1110, y: 466, patrolMin: 980, patrolMax: 1360 },
    { x: 1700, y: 466, patrolMin: 1600, patrolMax: 1980 }
  ];

  const hotChocolate = { x: 1460, y: 302, width: 20, height: 28, collected: false };

  const flameGate = { x: 1980, y: 440, width: 36, height: 50, active: true };

  const exit = { x: 2310, y: 430, width: 50, height: 60 };

  return {
    id: "1-1",
    name: "La Rue Chocolatiere",
    timeLimit: 180,
    width: 2400,
    height: 540,
    spawn: { x: 60, y: 430 },
    platforms,
    coins,
    enemies,
    hotChocolate,
    flameGate,
    exit
  };
}
