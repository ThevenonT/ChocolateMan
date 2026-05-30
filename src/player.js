export class Player {
  constructor(spawn) {
    this.x = spawn.x;
    this.y = spawn.y;
    this.width = 28;
    this.height = 34;
    this.vx = 0;
    this.vy = 0;
    this.speed = 220;
    this.jumpPower = 460;
    this.gravity = 1200;
    this.onGround = false;
    this.facing = 1;

    this.lives = 3;
    this.invincibleTimer = 0;

    this.flameUnlocked = false;
    this.flameCharge = 0;
    this.flameMax = 100;
    this.flameActiveTimer = 0;
    this.attackCooldown = 0;
  }

  unlockFlame() {
    this.flameUnlocked = true;
    this.flameCharge = this.flameMax;
  }

  canAttack() {
    return this.flameUnlocked && this.flameCharge > 0 && this.attackCooldown <= 0;
  }

  useAttack() {
    this.attackCooldown = 0.18;
    this.flameActiveTimer = 0.12;
    this.flameCharge = Math.max(0, this.flameCharge - 20);
  }

  getAttackHitbox() {
    if (this.flameActiveTimer <= 0) return null;
    const width = 56;
    const height = 28;
    const x = this.facing === 1 ? this.x + this.width : this.x - width;
    const y = this.y + 2;
    return { x, y, width, height };
  }

  update(dt, input) {
    if (this.invincibleTimer > 0) this.invincibleTimer -= dt;
    if (this.attackCooldown > 0) this.attackCooldown -= dt;
    if (this.flameActiveTimer > 0) this.flameActiveTimer -= dt;

    this.vx = 0;
    if (input.left) {
      this.vx = -this.speed;
      this.facing = -1;
    }
    if (input.right) {
      this.vx = this.speed;
      this.facing = 1;
    }

    if (input.jumpPressed && this.onGround) {
      this.vy = -this.jumpPower;
      this.onGround = false;
    }

    this.vy += this.gravity * dt;
    this.x += this.vx * dt;
    this.y += this.vy * dt;
  }

  draw(ctx, cameraX) {
    const px = Math.floor(this.x - cameraX);
    const py = Math.floor(this.y);

    const blink = this.invincibleTimer > 0 && Math.floor(this.invincibleTimer * 20) % 2 === 0;
    if (blink) return;

    ctx.fillStyle = "#4a2a11";
    ctx.fillRect(px + 10, py + 4, 8, 8);

    ctx.fillStyle = "#c58f63";
    ctx.fillRect(px + 8, py + 12, 12, 10);

    ctx.fillStyle = "#202020";
    ctx.fillRect(px + 7, py + 22, 6, 12);
    ctx.fillRect(px + 15, py + 22, 6, 12);

    ctx.fillStyle = "#000";
    ctx.fillRect(px + 10, py + 15, 2, 2);
    ctx.fillRect(px + 16, py + 15, 2, 2);

    ctx.fillStyle = "#000";
    ctx.fillRect(px + 4, py + 14, 4, 3);
    ctx.fillStyle = "#ffd400";
    ctx.fillRect(px + 4, py + 17, 4, 3);
    ctx.fillStyle = "#d21f26";
    ctx.fillRect(px + 4, py + 20, 4, 3);

    if (this.flameActiveTimer > 0) {
      const hb = this.getAttackHitbox();
      ctx.fillStyle = "#ff8d24cc";
      ctx.fillRect(Math.floor(hb.x - cameraX), Math.floor(hb.y), hb.width, hb.height);
    }
  }
}
