<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f172a,50:15803d,100:22c55e&height=175&section=header&text=Snake%20Game%20%26%20ML%20Notebooks&fontSize=34&fontColor=ffffff&fontAlignY=38&desc=Zero-Dependency%20Browser%20Snake%20Game%20%C2%B7%208%20Classic%20ML%20%26%20Python%20Notebooks&descSize=14&descColor=dcfce7&descAlignY=63" width="100%" alt="Snake Game and ML Notebooks Banner"/>

<br/>

[![Play Live](https://img.shields.io/badge/Play%20Snake-GitHub%20Pages-16a34a?style=for-the-badge&logo=githubpages&logoColor=white)](https://jadhav-prathamesh.github.io/Project/)
[![CI](https://github.com/jadhav-prathamesh/Project/actions/workflows/ci.yml/badge.svg?style=for-the-badge)](https://github.com/jadhav-prathamesh/Project/actions/workflows/ci.yml)
[![Tests](https://img.shields.io/badge/node%3Atest-7%20passing-10b981?style=for-the-badge&logo=nodedotjs&logoColor=white)](tests/game-logic.test.mjs)
[![Explore the diagram](https://img.shields.io/badge/Explore%20the%20diagram-GitDiagram-6d28d9?style=for-the-badge&logo=mermaid&logoColor=white)](https://gitdiagram.com/jadhav-prathamesh/Project)
[![License](https://img.shields.io/badge/License-Apache%202.0-f59e0b?style=for-the-badge)](LICENSE)

<br/>

**A dependency-free vanilla JS Snake Game (playable live on GitHub Pages) alongside 8 exploratory ML & Python notebooks spanning regression, classification, NLP, and computer vision.**

[🎮 **Play Live**](https://jadhav-prathamesh.github.io/Project/) &nbsp;·&nbsp;
[📐 **Architecture**](#-snake-game-architecture) &nbsp;·&nbsp;
[🤖 **Notebooks**](#-machine-learning--python-notebooks) &nbsp;·&nbsp;
[⚙️ **Quick Start**](#-quick-start) &nbsp;·&nbsp;
[⚠️ **Limitations**](#-limitations--repo-note)

</div>

---

## 🎯 What's Inside

This repository combines two tracks:
1. **Browser Snake Game** (`index.html`, `styles.css`, `src/`) — clean separation between pure ES-module game logic (`src/game-logic.js`) and DOM rendering (`src/main.js`), zero build step, keyboard + touch controls, and Node built-in unit tests.
2. **8 ML & Python Notebooks** — early learning notebooks covering tabular regression/classification, NLP sentiment, computer vision crack detection, and a CLI account-management menu.

---

## 📐 Snake Game Architecture

```mermaid
flowchart TB
    classDef ui fill:#1d4ed8,stroke:#93c5fd,color:#ffffff,stroke-width:1.5px
    classDef logic fill:#15803d,stroke:#86efac,color:#ffffff,stroke-width:2px
    classDef ctrl fill:#6d28d9,stroke:#c4b5fd,color:#ffffff,stroke-width:1.5px
    classDef test fill:#0f766e,stroke:#5eead4,color:#ffffff,stroke-width:1.5px

    subgraph Browser["Browser (index.html + styles.css)"]
        Board["16×16 Game Grid &amp; Score"]:::ui
        Ctrls["Arrow / WASD + Touch Buttons"]:::ui
    end

    subgraph Controller["DOM Controller (src/main.js)"]
        Events["keydown / click handlers"]:::ctrl
        Loop["setInterval tick loop (140 ms)"]:::ctrl
        Render["render()"]:::ctrl
    end

    subgraph Core["Pure Game Logic (src/game-logic.js)"]
        Init["createInitialState() / restartGame()"]:::logic
        Queue["queueDirection()"]:::logic
        Step["stepGame() + placeFood()"]:::logic
        Pause["togglePause()"]:::logic
    end

    Tests["node:test<br/>tests/game-logic.test.mjs"]:::test

    Ctrls --> Events
    Events --> Queue --> Step
    Events --> Pause --> Loop
    Loop --> Step
    Init --> Render
    Step --> Render --> Board
    Tests -.-> Core
```

---

## ⚙️ Quick Start

### Play the Snake Game locally

```bash
git clone https://github.com/jadhav-prathamesh/Project.git
cd Project

# Serve locally (required for ES modules)
python -m http.server 8000
# Open http://localhost:8000
```

### Run Snake Game unit tests (Node 20+, zero dependencies)

```bash
node --check src/game-logic.js
node --check src/main.js
node --test tests/game-logic.test.mjs
```

### Open the Notebooks

```bash
python -m pip install jupyter scikit-learn pandas matplotlib
jupyter notebook
```

---

## 🤖 Machine Learning & Python Notebooks

| # | Notebook | Domain | Notes |
| :-: | :--- | :--- | :--- |
| 1 | `Car_Price_Predection.ipynb` | Regression | Used car price prediction |
| 2 | `ML Project Regression model cement .ipynb` | Regression | Concrete strength prediction |
| 3 | `Diabetes_Predictor.ipynb` | Classification | Diabetes prediction from health features |
| 4 | `Classification model to identify employee attrition.ipynb` | Classification | Employee attrition classification |
| 5 | `Classification Model to Identify Multiple Diseases.ipynb` | Multi-class | Disease classification from symptoms |
| 6 | `Restaurant_Review_Classification_Project.ipynb` | NLP | Restaurant review sentiment classification |
| 7 | `Crack_detection.ipynb` | Computer Vision | Structural crack image detection |
| 8 | `Account_Managment__System.ipynb` | Python CLI | Console menu-based account management exercise |

---

## 🔧 Configuration

No API keys, `.env` files, or build tools are required for the Snake Game.

| Constant (`src/game-logic.js`) | Default | Purpose |
| :--- | :---: | :--- |
| `GRID_SIZE` | `16` | Board width/height in cells (`16 × 16`) |
| `INITIAL_DIRECTION` | `"right"` | Starting movement direction |
| `TICK_MS` | `140` | Game loop interval in milliseconds |

---

## 📂 Project Structure

```text
.
├── .github/workflows/ci.yml        # Node 22 syntax check + node:test suite
├── .nojekyll                       # Serves static files cleanly on GitHub Pages
├── index.html                      # Snake Game entrypoint
├── styles.css                      # Responsive styling
├── src/
│   ├── game-logic.js               # Pure exported game logic (no DOM deps)
│   └── main.js                     # Browser event loop & DOM renderer
├── tests/
│   └── game-logic.test.mjs         # 7 unit tests (node:test)
├── *.ipynb                         # 8 ML & Python practice notebooks
└── LICENSE                         # Apache License 2.0
```

## ⚠️ Limitations & Repo Note

- **Mixed / grab-bag repository:** Combines a vanilla JS game with 8 standalone learning notebooks; existing notebook filenames (including minor spelling/spacing quirks) are kept intact to avoid breaking external links.
- **Notebooks are not executed in CI:** Datasets for those notebooks are not bundled, so CI tests only the Snake Game JS modules.
- **Generic repository name (`Project`):** Retained to preserve existing links.

---

<div align="center">

Built by [Prathamesh Jadhav](https://github.com/jadhav-prathamesh) · [LinkedIn](https://www.linkedin.com/in/prathmesh--jadhav) · [Apache 2.0 License](LICENSE)

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:22c55e,50:15803d,100:0f172a&height=85&section=footer" width="100%" alt="Footer Wave"/>

</div>
