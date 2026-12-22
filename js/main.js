window.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const hud = document.getElementById("hud");
  const fpsEl = document.getElementById("hud-fps");
  const scoreEl = document.getElementById("hud-score");
  const overlay = document.getElementById("overlay");
  const startBtn = document.getElementById("start-btn");
  const pauseBtn = document.getElementById("pause-btn");
  const controlsBtn = document.getElementById("controls-btn");
  const controlGuide = document.getElementById("control-guide");
  const leftCdEl = document.getElementById("hud-left-cd");
  const rightCdEl = document.getElementById("hud-right-cd");

  const game = new window.TwinBlades.Game({
    canvas,
    hud,
    fpsEl,
    scoreEl,
    overlay,
    startBtn,
    pauseBtn,
    controlsBtn,
    controlGuide,
    leftCdEl,
    rightCdEl,
  });

  game.run();
});
