window.addEventListener("DOMContentLoaded", () => {
  "use strict";

  const canvas = document.getElementById("game-canvas");
  const hud = document.getElementById("hud");
  const fpsEl = document.getElementById("hud-fps");
  const scoreEl = document.getElementById("hud-score");
  const levelEl = document.getElementById("hud-level");
  const hpFillEl = document.getElementById("hud-hp-fill");
  const overlay = document.getElementById("overlay");
  const overlayTitle = overlay.querySelector(".title");
  const overlaySubtitle = overlay.querySelector(".subtitle");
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
    levelEl,
    hpFillEl,
    overlay,
    overlayTitle,
    overlaySubtitle,
    startBtn,
    pauseBtn,
    controlsBtn,
    controlGuide,
    leftCdEl,
    rightCdEl,
  });

  game.run();
});
