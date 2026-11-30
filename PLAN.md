# Typing Game Plan

## Goal

Build a small, clean, minimal typing game that runs in a web browser using only HTML, CSS, and JavaScript. The project has two purposes:

- **Fun:** a game that is enjoyable to play.
- **Practice:** a way to practice coding and working with AI for a class. The code should stay simple and readable so it can be understood and explained.

## Core Game Idea

Words fall from the top of the screen at random horizontal positions. The player types the letters of a word to destroy it before it reaches the bottom.

- Typing the first letter locks onto a falling word that starts with that letter.
- Typed letters are highlighted on the locked word. Only that word reacts to typing until it is finished.
- Finishing the word makes it disappear automatically. There is no Enter key.
- A wrong letter makes the locked word flash red, but it keeps its progress.
- If a word reaches the bottom, the player loses one of 3 lives.
- When all lives are gone, the game ends.
- The longer the player survives, the faster the words fall and the harder the words get.
- Completing a word awards 10 points per letter, and the final score appears when the game ends.

## The Three Must-Have Features

1. **Core typing loop**
   Words fall, the player locks onto one by typing, letters highlight, and the word disappears when finished. A wrong letter flashes red but keeps progress.

2. **Lives and game over**
   The player has 3 lives and loses one when a word reaches the bottom. At 0 lives, a Game Over screen appears with a Restart button.

3. **Rising difficulty**
   Falling speed increases gradually over time survived. Words come from three tiers (short, medium, long), and harder tiers appear later in the game.

## Technical Approach

**Tools:** plain HTML, CSS, and JavaScript only. No frameworks, no libraries, no build step. The game runs by opening `index.html` in a browser.

**Files:**
- `index.html`: page structure (game area, lives display, Game Over screen)
- `style.css`: clean, minimal styling and the red-flash effect
- `script.js`: all game logic

**How the game works (high level):**
- **Game loop:** a repeating loop (using `requestAnimationFrame`) moves every word down a little each frame.
- **Word objects:** each falling word is stored as an object with its text, position, and how many letters have been typed. These are kept in an array.
- **Spawning:** a timer adds a new word at a random horizontal position every couple of seconds.
- **Typing:** a `keydown` listener reads each key press. If no word is locked, it looks for a falling word starting with that letter. If one is locked, it checks whether the key is the next correct letter.
- **Lives:** when a word passes the bottom, it is removed and the life counter goes down. At 0, the loop stops and the Game Over screen appears.
- **Difficulty:** the game tracks elapsed time. Words start at 60 pixels per second and speed up by 0.70 pixels per second for each second survived, up to 150. Medium words join at 30 seconds and long words at 60 seconds.
- **Word list:** three time-gated groups of words (short, medium, long) stored in `script.js`.

**Approach to building:**
- Follow `ROADMAP.md`, one milestone at a time.
- Test in the browser after each milestone before moving on.
- Keep functions small and add comments explaining each part.

## Optional Things to Do Later

These are not part of the first version.

- High score saved in the browser (using `localStorage`)
- Start screen
- Sound effects
- Easy and hard word lists the player can choose from
- Pause button
- Combo bonus for typing words quickly
- Mobile-friendly layout
