# Typing Game Roadmap

A clean, minimal typing game where words fall from the top of the screen. Built with plain HTML, CSS, and JavaScript. It is meant to be fun to play and good practice for coding with AI.

## The 3 Must-Have Features

1. **Core typing loop:** words fall, you type to lock onto one, letters highlight, and the word disappears when finished. A wrong letter flashes red but keeps your progress.
2. **Lives and game over:** 3 lives, and you lose one when a word reaches the bottom. Game Over screen with a Restart button.
3. **Rising difficulty:** words fall faster and get harder (longer) the longer you survive.

## Project Files

- `index.html`: the page structure
- `style.css`: the clean, minimal look
- `script.js`: the game logic

To test any milestone, open `index.html` in your browser (double-click it, or right-click and choose "Open with" your browser). After changing code, refresh the page.

---

## Milestone 1: One Word Falls (smallest working version)

**Goal:** prove the basic idea works with a single word.

- [x] Create `index.html`, `style.css`, and `script.js` and link them together
- [x] Show a game area (a plain box) in the browser
- [x] One word appears at the top at a random horizontal position
- [x] The word slowly falls down the screen
- [x] Typing the word's letters correctly makes it disappear
- [x] A new word then appears at the top
- [x] If the word reaches the bottom, it disappears and a new word starts at the top (no lives yet)

**How to test:** open the page. Type the falling word and watch it vanish and be replaced. Let one hit the bottom and confirm a new one starts.

---

## Milestone 2: Many Words and Lock-On Typing

**Goal:** make it feel like a real typing game with several words at once.

- [x] A new word spawns every couple of seconds, so several are falling at the same time
- [x] Words come from a small starter list of short words
- [x] Typing a first letter locks onto a falling word that starts with that letter
- [x] Typed letters are highlighted on the locked word
- [x] While locked on, only that word reacts to typing
- [x] A wrong letter makes the word flash red but keeps your progress
- [x] Finishing the word removes it and unlocks the game so you can pick another

**How to test:** let 4 or 5 words fall, start typing one, and check that the highlight follows your typing. Type a wrong letter and check the red flash. Finish a word and lock onto the next one.

---

## Milestone 3: Lives and Game Over (Must-Have 2)

**Goal:** give the game stakes and an ending.

- [x] Show 3 lives on screen
- [x] A word reaching the bottom removes one life
- [x] When lives reach 0, words stop falling and a Game Over screen appears
- [x] A Restart button resets everything (lives, words, locked word) and starts a new game

**How to test:** let three words hit the bottom on purpose and confirm the Game Over screen shows. Press Restart and confirm the game starts fresh with 3 lives.

---

## Milestone 4: Rising Difficulty (Must-Have 3)

**Goal:** the game gets harder the longer you survive.

- [ ] Split the word list into three tiers: short, medium, and long words
- [ ] Track how long the current game has lasted
- [ ] Words fall faster as time goes on
- [ ] Early in the game only short words appear, then medium words join in, then long words
- [ ] Restart resets the difficulty back to the beginning

**How to test:** play for a minute or two and notice words getting faster and longer. To test quickly, temporarily shorten the time thresholds in `script.js`, then change them back.

---

## Milestone 5: Polish and Cleanup

**Goal:** make it look good and feel solid.

- [ ] Clean, minimal styling: simple fonts, plenty of space, a few calm colors
- [ ] The locked word looks clearly different from the other words
- [ ] Lives are easy to read at a glance
- [ ] The Game Over screen looks tidy
- [ ] Comments in the code explain what each section does
- [ ] Test in at least two browsers (for example Chrome and Firefox)
- [ ] Fix any bugs you find while playing

**How to test:** play several full games from start to Game Over and back. Check that nothing breaks after restarting multiple times.

---

## Version 2 Ideas (not part of the first version)

Add these only after Milestone 5 is done. Each one can become its own small milestone.

- [ ] Score counter (the easiest one to add first)
- [ ] High score saved in the browser
- [ ] Start screen
- [ ] Sound effects
- [ ] Easy and hard word lists the player can choose from
- [ ] Pause button
- [ ] Combo bonus for typing words quickly

---

## Working With AI on This Project

- Build one milestone at a time, and make sure it works before moving on.
- After each milestone, ask the AI to explain any code you do not understand.
- Keep notes on what you asked for and what you changed. This is useful for your class.
