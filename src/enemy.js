export class Enemy {
  constructor(x, y, patrolMin, patrolMax) {
    this.x = x;
    this.y = y;
    this.width = 30;
    this.height = 24;
    this.vx = 70;
    this.vy = 0;
    this.gravity = 1000;
    this.onGround = false;
    this.patrolMin = patrolMin;
    this.patrolMax = patrolMax;
    this.dead = false;
  }

  update(dt) {
    this.vy += this.gravity * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;

    if (this.x < this.patrolMin) {
      this.x = this.patrolMin;
      this.vx = Math.abs(this.vx);
    }
    if (this.x + this.width > this.patrolMax) {
      this.x = this.patrolMax - this.width;
      this.vx = -Math.abs(this.vx);
    }
  }

  draw(ctx, cameraX) {
    if (this.dead) return;
    const px = Math.floor(this.x - cameraX);
    const py = Math.floor(this.y);

    ctx.fillStyle = "#a66d3d";
    ctx.fillRect(px + 3, py + 2, 24, 18);

    ctx.fillStyle = "#111";
    ctx.fillRect(px + 8, py + 8, 3, 3);
    ctx.fillRect(px + 18, py + 8, 3, 3);

    ctx.fillStyle = "#41250d";
    ctx.fillRect(px + 7, py + 20, 4, 4);
    ctx.fillRect(px + 19, py + 20, 4, 4);
  }
}
