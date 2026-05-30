export class Input {
  constructor() {
    this.left = false;
    this.right = false;
    this.jumpPressed = false;
    this.attackPressed = false;
    this.pausePressed = false;
    this._bindKeyboard();
  }

  _bindKeyboard() {
    window.addEventListener("keydown", (e) => {
      const key = e.key.toLowerCase();
      if (key === "arrowleft" || key === "q") this.left = true;
      if (key === "arrowright" || key === "d") this.right = true;
      if (key === " ") this.jumpPressed = true;
      if (key === "f") this.attackPressed = true;
      if (key === "escape") this.pausePressed = true;
    });

    window.addEventListener("keyup", (e) => {
      const key = e.key.toLowerCase();
      if (key === "arrowleft" || key === "q") this.left = false;
      if (key === "arrowright" || key === "d") this.right = false;
      if (key === " ") this.jumpPressed = false;
      if (key === "f") this.attackPressed = false;
    });
  }

  bindMobileControls(container) {
    const setAction = (action, pressed) => {
      if (action === "left") this.left = pressed;
      if (action === "right") this.right = pressed;
      if (action === "jump") this.jumpPressed = pressed;
      if (action === "attack") this.attackPressed = pressed;
    };

    for (const btn of container.querySelectorAll("button[data-action]")) {
      const action = btn.dataset.action;
      btn.addEventListener("touchstart", (e) => {
        e.preventDefault();
        setAction(action, true);
      });
      btn.addEventListener("touchend", (e) => {
        e.preventDefault();
        setAction(action, false);
      });
      btn.addEventListener("mousedown", () => setAction(action, true));
      btn.addEventListener("mouseup", () => setAction(action, false));
      btn.addEventListener("mouseleave", () => setAction(action, false));
    }
  }

  consumePause() {
    const pressed = this.pausePressed;
    this.pausePressed = false;
    return pressed;
  }
}
