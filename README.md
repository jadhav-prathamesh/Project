<div align="center">
  <h1>🐍 Snake Game & ML Projects</h1>
  <p><strong>A showcase of versatile engineering — from browser games to machine learning</strong></p>

  <p>
    <a href="#-snake-game"><strong>Snake Game</strong></a> •
    <a href="#-machine-learning-projects"><strong>ML Projects</strong></a> •
    <a href="#get-started"><strong>Get Started</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/status-active-success" alt="Active">
    <img src="https://img.shields.io/badge/license-Apache%202.0-green" alt="Apache 2.0">
    <img src="https://img.shields.io/badge/web-HTML%2FCSS%2FJS-orange" alt="Web">
    <img src="https://img.shields.io/badge/python-ML%20Notebooks-blue" alt="Notebooks">
    <img src="https://img.shields.io/badge/PRs-welcome-important" alt="PRs welcome">
  </p>
</div>

---

## 🐍 Snake Game

A clean, dependency-free browser version of the classic Snake game built with vanilla HTML, CSS, and JavaScript. Focused on smooth gameplay, responsive controls, and a polished visual design.

### Features

- 🎮 Classic Snake gameplay with keyboard & touch controls
- ⌨️ **Arrow keys** or **WASD** support
- ⏸️ Pause and restart controls
- 📊 Score tracking with live updates
- 🧱 Collision detection for walls and self-contact
- 📱 On-screen directional buttons for mobile
- 🎨 Clean, warm-toned visual design
- 🚫 **No external libraries or build tools** — open `index.html` and play

### Tech Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure & semantics |
| CSS3 | Styling, layout, responsive design |
| JavaScript (ES Modules) | Game logic, DOM manipulation |

### Quick Start

```bash
# Option 1: Direct open
open index.html

# Option 2: Local server
python -m http.server 8000
# Visit http://localhost:8000
```

---

## 🤖 Machine Learning Projects

A collection of hands-on ML notebooks covering diverse problem domains:

### Notebooks

| # | Project | Domain | Description |
|---|---------|--------|-------------|
| 1 | 🏠 **Car Price Prediction** | Regression | Predict used car prices from features |
| 2 | 📉 **Cement Strength Prediction** | Regression | ML regression model for concrete strength |
| 3 | 🩺 **Diabetes Predictor** | Classification | Predict diabetes onset from health metrics |
| 4 | 💼 **Employee Attrition** | Classification | Identify employees at risk of leaving |
| 5 | 🦠 **Multiple Disease Classification** | Multi-class | Identify diseases from symptoms |
| 6 | 🏪 **Restaurant Review Classification** | NLP | Sentiment analysis on restaurant reviews |
| 7 | 🏗️ **Crack Detection** | Computer Vision | Detect structural cracks from images |
| 8 | 👤 **Account Management System** | Full-stack | Web-based account management |

### Running Notebooks

```bash
# Install Jupyter
python -m pip install jupyter

# Launch
jupyter notebook
```

---

## 🚀 Get Started

### Snake Game (Instant)

```bash
# Just open the file
open index.html
```

### ML Notebooks

```bash
git clone https://github.com/jadhav-prathamesh/Project.git
cd Project
python -m pip install jupyter scikit-learn pandas matplotlib
jupyter notebook
```

---

## 🏗️ Snake Game Architecture

```mermaid
flowchart TB
    subgraph UI["🖥️ Browser (index.html)"]
        BOARD["🎮 Game Board<br/>16x16 grid"]
        SCORE["📊 Score Display"]
        STATUS["📝 Status Text"]
        CTRLS["⌨️ Arrow/WASD Keys<br/>🖱️ On-screen Buttons"]
    end

    subgraph Logic["🧠 Game Logic (game-logic.js)"]
        INIT["createInitialState()"]
        STEP["stepGame()"]
        QUEUE["queueDirection()"]
        FOOD["placeFood()"]
        PAUSE["togglePause()"]
    end

    subgraph Controller["🎮 Controller (main.js)"]
        RENDER["render()"]
        LOOP["syncLoop()"]
        EVENTS["keydown + click handlers"]
    end

    UI --> EVENTS
    EVENTS --> QUEUE
    QUEUE --> STEP
    STEP --> FOOD
    STEP --> RENDER
    RENDER --> BOARD
    LOOP --> STEP
    PAUSE --> LOOP

    style BOARD fill:#1a1a2e,stroke:#e94560,color:#fff
    style LOGIC fill:#16213e,stroke:#0f3460,color:#fff
    style CTRL fill:#1a1a2e,stroke:#e94560,color:#fff
```

## 📁 Repository Structure

```
Project/
├── index.html                  # Snake Game — entry point
├── styles.css                  # Snake Game — styling
├── src/
│   ├── main.js                 # Snake Game — UI controller
│   └── game-logic.js           # Snake Game — pure game logic (exported)
├── README.md                   # This file
├── LICENSE                     # Apache 2.0
├── Car_Price_Predection.ipynb
├── Classification model to identify employee attrition.ipynb
├── Classification Model to Identify Multiple Diseases.ipynb
├── Crack_detection.ipynb
├── Diabetes_Predictor.ipynb
├── ML Project Regression model cement .ipynb
├── Restaurant_Review_Classification_Project.ipynb
└── .github/                    # Issue & PR templates
```

---

## 📜 License

This project is licensed under the **Apache License 2.0** — see [LICENSE](LICENSE) for details.

---

<div align="center">
  <sub>From browser games to ML — built with ❤️</sub>
</div>

