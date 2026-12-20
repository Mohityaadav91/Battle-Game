# 🏰 Battle Game — Tower Battle

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![No Build Step](https://img.shields.io/badge/No_Build_Step-Ready_to_Play-22C55E?style=for-the-badge)

A colorful, lightweight **tower-conquest strategy game** that runs directly in the browser. Select a blue tower, send half of its troops to another tower, grow your army, and capture the complete map before the orange enemy does.

## ✨ Features

- 🎨 Bright gradient battlefield with animated marching squads
- 🏯 Six towers with different strengths and troop-growth rates
- 🤖 Simple enemy AI that attacks the weakest available target
- 📱 Responsive layout for desktop and mobile
- ⚡ No framework, package installation, or build step
- 🧪 Separate game logic with automated Node.js tests

## 🎮 How to play

1. Open `index.html` in a browser.
2. Tap one of your **blue towers**.
3. Tap another tower to send half of the selected tower's troops.
4. Capture neutral and enemy towers while defending your own.
5. You win when no enemy tower or travelling enemy squad remains.

## ▶️ Run locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

You can also open `index.html` directly.

## 🧪 Test the game logic

```bash
node test.js
```

The tests cover game setup, troop movement, tower capture, enemy AI, and win detection.

## 🗂️ Project structure

```text
tower-battle-game/
├── index.html      # Game screen and browser interaction
├── game-logic.js   # Reusable rules: movement, capture, AI, winning
├── test.js         # Automated logic tests
└── README.md
```

## 🐍 Original Python version

The first version of this game is still included:

```bash
python3 battle_game.py
```

You play as the Raja of Alwar: grow your army, earn gold, and conquer Jaipur, Jodhpur, Udaipur, Kota, and Bikaner.

## 👨‍💻 Author

**Mohit Kumar** — QA / Manual Testing and New Product Development  
[GitHub](https://github.com/Mohityaadav91) · [LinkedIn](https://www.linkedin.com/in/mohit-kumar-564ab2257)
