window.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const hud = document.getElementById("hud");
  const fpsEl = document.getElementById("hud-fps");
  const overlay = document.getElementById("overlay");
  const startBtn = document.getElementById("start-btn");
  const pauseBtn = document.getElementById("pause-btn");
  const controlsBtn = document.getElementById("controls-btn");
  const controlGuide = document.getElementById("control-guide");

  const game = new window.TwinBlades.Game({
    canvas,
    hud,
    fpsEl,
    overlay,
    startBtn,
    pauseBtn,
    controlsBtn,
    controlGuide,
  });

  game.run();
});
