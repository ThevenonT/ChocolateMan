export function intersects(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

export function resolvePlatformCollision(entity, platforms, previousY) {
  entity.onGround = false;
  for (const p of platforms) {
    if (!intersects(entity, p)) continue;

    const wasAbove = previousY + entity.height <= p.y;
    if (wasAbove && entity.vy >= 0) {
      entity.y = p.y - entity.height;
      entity.vy = 0;
      entity.onGround = true;
    }
  }
}
