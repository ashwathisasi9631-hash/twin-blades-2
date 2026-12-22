# Twin Blades

A 2D HTML5 Canvas action game built with vanilla JavaScript, featuring dual independently controlled blades, smooth movement physics, static obstacles, patrolling hazards, Dual-Linked Targets, and a two-level progression system.

## Running Locally in Microsoft Edge

1. Open File Explorer and navigate to the project folder.
2. Double-click `index.html` to open it directly in **Microsoft Edge** (no build step or local server required).

Alternatively, from PowerShell:
```powershell
Start-Process msedge ".\index.html"
```

## Controls

| Action | Keys / Input |
| :--- | :--- |
| **Move** | `W` `A` `S` `D` or Arrow Keys |
| **Aim** | Mouse Cursor |
| **Left Blade (Cyan)** | `J` or Left Mouse Button |
| **Right Blade (Crimson)** | `K` or Right Mouse Button |
| **Twin Slash (Simultaneous)** | `J + K` or Left + Right Mouse Button |
| **Pause / Resume** | `Esc` or `P` |
| **Toggle Control Guide** | `H` |

## Gameplay & Levels

- **Level 1 – Step 1 (Warm-up)**: Destroy **5** basic `1 HP` targets while learning movement and obstacle navigation (`0.75×` hazard speed, `60s` timer).
- **Level 1 – Step 2 (Twin Slash Challenge)**: Destroy **8** `2 HP` targets and **Dual-Linked Targets** (`1.0×` hazard speed).
- **Level 2 (Precision Challenge)**: Destroy **12** targets with faster `1.45×` patrolling hazards (`75s` timer, `+20 HP` recovery bonus on entry).
- **Dual-Linked Targets**: Cyan targets can only be damaged by the **Left Blade**, and Crimson targets only by the **Right Blade**. Shattering them with a simultaneous **Twin Slash** awards double points.

## Project Structure

```text
twin blades 3/
├── index.html          # Main HTML5 page, canvas, HUD, and overlays
├── style.css           # Responsive 16:9 layout, HUD, and menu styling
├── README.md           # Project documentation
└── js/
    ├── input.js        # Keyboard, mouse, and blur input handling
    ├── player.js       # Player physics, arena bounds, and motion trail
    ├── obstacles.js    # Symmetrical static obstacles & Circle-vs-AABB collision
    ├── hazards.js      # Predictable patrolling saw-drones & knockback
    ├── targets.js      # Target spawning, hit detection, Dual Targets, & particles
    ├── blades.js       # Independent & simultaneous Twin Blades controller
    ├── renderer.js     # 2D Canvas rendering for arena, entities, & effects
    ├── game.js         # Game loop, level progression, HUD, & state machine
    └── main.js         # DOMContentLoaded bootstrapper
```
