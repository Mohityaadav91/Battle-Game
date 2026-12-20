# 🏰 Battle Game

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)

[![Play live](https://img.shields.io/badge/▶_Play_Live-Tower_Battle-22C55E?style=for-the-badge)](https://mohityaadav91.github.io/Battle-Game/)

![Tower Battle preview](assets/preview.svg)

This repo has two versions of my battle game.

The first one is a small Python game. You are the Raja of Alwar, you grow your army and gold, and you try to conquer Jaipur, Jodhpur, Udaipur, Kota, and Bikaner.

Later, I made a colorful browser version called **Tower Battle**. In that version, you select your blue tower, send half of its troops to another tower, and try to capture the full map before the orange enemy captures yours.

## Play the browser version

Open `index.html` in any browser. No installation or build step is needed.

If you prefer running it through a local server:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

### How it works

1. Tap one of your blue towers.
2. Tap another tower to send half of its troops there.
3. Owned towers keep creating troops. Bigger towers grow a little faster.
4. Capture every enemy tower and stop their travelling squads to win.

The enemy is not very smart yet — it mainly looks for a weak tower and attacks it. That keeps the game simple, but it still punishes you if you leave a tower almost empty.

## Play the Python version

```bash
python3 battle_game.py
```

## Check the game logic

I kept the main rules in `game-logic.js`, separate from the screen code. That made it easier to test troop movement, tower capture, enemy moves, and the win condition without opening the browser every time.

```bash
node test.js
```

## Files

```text
index.html       Browser game screen
game-logic.js    Main game rules
test.js          Small automated checks for the rules
battle_game.py   Original Python version
assets/          Preview image used in this README
```

## What I want to improve next

- Better enemy decisions instead of always attacking the weakest tower
- Sound effects and a small victory animation
- Different maps and difficulty levels
- A score based on time and troops remaining

Made by [Mohit Kumar](https://github.com/Mohityaadav91).
