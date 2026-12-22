window.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const hud = document.getElementById("hud");
  const fpsEl = document.getElementById("hud-fps");
  const overlay = document.getElementById("overlay");
  const startBtn = document.getElementById("start-btn");
  const pauseBtn = document.getElementById("pause-btn");

  const game = new window.TwinBlades.Game({
    canvas,
    hud,
    fpsEl,
    overlay,
    startBtn,
    pauseBtn,
  });

  game.run();
});
