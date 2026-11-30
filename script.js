// ============================================================
// Typing Game - score, lives, and rising difficulty
// ============================================================

// ---------- 1. Settings ----------
const START_FALL_SPEED = 60; // starting fall speed, in pixels per second
const SPEED_INCREASE = 0.70; // extra pixels per second for each second survived
const MAX_FALL_SPEED = 150;  // keep words playable even in a long game
const SPAWN_INTERVAL = 2;    // seconds between new words
const MAX_LIVES = 3;         // how many lives you start with

// Harder word groups become available as the player survives longer.
const WORD_TIERS = [
  { unlockAt: 0, words: [
    "cat", "dog", "sun", "run", "map", "red", "box", "pen",
    "cup", "hat", "sky", "fish", "moon", "star"
  ] },
  { unlockAt: 30, words: [
    "tree", "book", "green", "light", "quick", "small", "sound", "water"
  ] },
  { unlockAt: 60, words: [
    "planet", "bright", "keyboard", "practice", "triangle", "wonderful"
  ] }
];

// ---------- 2. Grab things from the page ----------
const gameArea = document.getElementById("game-area");
const livesDisplay = document.getElementById("lives");
const scoreDisplay = document.getElementById("score");
const gameOverScreen = document.getElementById("game-over");
const finalScoreDisplay = document.getElementById("final-score");
const restartButton = document.getElementById("restart-button");

// ---------- 3. Game state (what the game remembers) ----------
// Every falling word is an object stored in this list. Each one looks like:
// { text: "moon", element: <div>, x: 120, y: 45, typed: 2 }
let fallingWords = [];

let lockedWord = null;   // the word you are currently typing (or null if none)
let spawnTimer = 0;      // counts seconds until the next word appears
let lastTime = 0;        // time of the previous frame, for smooth movement
let lives = MAX_LIVES;   // lives you have left
let score = 0;           // points earned by finishing words
let gameTime = 0;        // seconds survived in this game
let gameOver = false;    // true once you run out of lives

// ---------- 4. Pick a random word ----------
// We try not to pick a word that starts with the same letter as a word
// already on screen, so it is clear which word you are aiming at.
function pickRandomWord() {
  // Make every tier up to the current time available.
  const availableWords = WORD_TIERS
    .filter(function (tier) { return gameTime >= tier.unlockAt; })
    .flatMap(function (tier) { return tier.words; });

  let word = "";
  for (let attempt = 0; attempt < 10; attempt++) {
    word = availableWords[Math.floor(Math.random() * availableWords.length)];
    const letterInUse = fallingWords.some(function (w) {
      return w.text[0] === word[0];
    });
    if (!letterInUse) {
      break;
    }
  }
  return word;
}

// ---------- 5. Add a new falling word at the top ----------
function spawnWord() {
  const text = pickRandomWord();

  const element = document.createElement("div");
  element.className = "word";
  gameArea.appendChild(element);

  const word = {
    text: text,
    element: element,
    x: 0,
    y: 0,
    typed: 0
  };

  // Draw the letters first so the browser knows how wide the word is
  drawLetters(word);

  // Random horizontal spot that keeps the whole word inside the box
  const maxX = gameArea.clientWidth - element.offsetWidth;
  word.x = Math.random() * maxX;

  fallingWords.push(word);
  drawPosition(word);
}

// ---------- 6. Show a word's letters, highlighting the typed part ----------
function drawLetters(word) {
  const typedPart = word.text.slice(0, word.typed);
  const restPart = word.text.slice(word.typed);
  word.element.innerHTML =
    '<span class="typed">' + typedPart + "</span>" + restPart;
}

// ---------- 7. Move a word's element to its current position ----------
function drawPosition(word) {
  word.element.style.transform = "translate(" + word.x + "px, " + word.y + "px)";
}

// ---------- 8. Remove a word from the game ----------
function removeWord(word) {
  word.element.remove();
  fallingWords = fallingWords.filter(function (w) {
    return w !== word;
  });
  if (lockedWord === word) {
    lockedWord = null;
  }
}

// ---------- 9. Show the lives as a row of dots ----------
function drawLives() {
  let html = "";
  for (let i = 0; i < MAX_LIVES; i++) {
    // Dots after the number of lives you have left are drawn as "lost"
    if (i < lives) {
      html += '<span class="life"></span>';
    } else {
      html += '<span class="life lost"></span>';
    }
  }
  livesDisplay.innerHTML = html;
}

// Update the score shown above the game area.
function drawScore() {
  scoreDisplay.textContent = "Score: " + score;
}

// ---------- 10. Lose a life (a word reached the bottom) ----------
function loseLife() {
  if (gameOver) {
    return;   // already over, don't lose more lives
  }
  lives--;
  drawLives();

  if (lives === 0) {
    endGame();
  }
}

// ---------- 11. End the game: show the Game Over screen ----------
function endGame() {
  gameOver = true;
  finalScoreDisplay.textContent = "Final score: " + score;
  gameOverScreen.hidden = false;
  restartButton.focus();   // so pressing Enter or Space also restarts
}

// ---------- 12. Start (or restart) the game from scratch ----------
function startGame() {
  // Clear every old word off the screen
  fallingWords.forEach(function (word) {
    word.element.remove();
  });
  fallingWords = [];

  // Reset everything the game remembers
  lockedWord = null;
  spawnTimer = 0;
  lives = MAX_LIVES;
  score = 0;
  gameTime = 0;
  gameOver = false;

  // Update what the player sees
  gameOverScreen.hidden = true;
  drawLives();
  drawScore();
  finalScoreDisplay.textContent = "";
  spawnWord();

  // Start the game loop
  requestAnimationFrame(function (time) {
    lastTime = time;   // set the starting time so the first frame isn't a big jump
    requestAnimationFrame(gameLoop);
  });
}

// ---------- 13. The game loop: runs about 60 times per second ----------
function gameLoop(currentTime) {
  // Seconds since the last frame (capped so the game doesn't jump
  // if you switch tabs and come back)
  let secondsPassed = (currentTime - lastTime) / 1000;
  lastTime = currentTime;
  if (secondsPassed > 0.1) {
    secondsPassed = 0.1;
  }

  // Time for a new word?
  spawnTimer += secondsPassed;
  gameTime += secondsPassed;
  if (spawnTimer >= SPAWN_INTERVAL) {
    spawnTimer = 0;
    spawnWord();
  }

  // Move every word down. We loop over a copy of the list because
  // words can be removed while we loop.
  fallingWords.slice().forEach(function (word) {
    const fallSpeed = Math.min(
      START_FALL_SPEED + gameTime * SPEED_INCREASE,
      MAX_FALL_SPEED
    );
    word.y += fallSpeed * secondsPassed;
    drawPosition(word);

    // If the bottom of the word reaches the bottom of the box,
    // remove it and lose a life
    const bottomOfWord = word.y + word.element.offsetHeight;
    if (bottomOfWord >= gameArea.clientHeight) {
      removeWord(word);
      loseLife();
    }
  });

  // Keep the loop going, unless the game just ended
  if (!gameOver) {
    requestAnimationFrame(gameLoop);
  }
}

// ---------- 14. Flash a word red for a moment (wrong letter) ----------
function flashWrong(word) {
  word.element.classList.add("wrong");
  setTimeout(function () {
    word.element.classList.remove("wrong");
  }, 200);
}

// ---------- 15. Typing: runs every time a key is pressed ----------
document.addEventListener("keydown", function (event) {
  // No typing once the game is over
  if (gameOver) {
    return;
  }

  // Only care about single letters (ignore Shift, Enter, arrows, etc.)
  if (event.key.length !== 1) {
    return;
  }
  const letter = event.key.toLowerCase();

  // CASE A: not locked onto a word yet -> look for one starting with this letter
  if (lockedWord === null) {
    // If several match, choose the lowest one on screen (closest to the bottom)
    let best = null;
    fallingWords.forEach(function (word) {
      if (word.text[0] === letter && (best === null || word.y > best.y)) {
        best = word;
      }
    });

    if (best !== null) {
      lockedWord = best;
      lockedWord.element.classList.add("locked");
      lockedWord.typed = 1;
      drawLetters(lockedWord);
    }
    // (If no word starts with that letter, nothing happens)
  }
  // CASE B: already locked -> check the next letter of that word
  else {
    const nextLetter = lockedWord.text[lockedWord.typed];

    if (letter === nextLetter) {
      lockedWord.typed++;
      drawLetters(lockedWord);
    } else {
      flashWrong(lockedWord);   // wrong letter: flash red, keep progress
    }
  }

  // If the locked word is fully typed, remove it and unlock
  if (lockedWord !== null && lockedWord.typed === lockedWord.text.length) {
    // Award 10 points per letter so longer completed words score more.
    score += lockedWord.text.length * 10;
    drawScore();
    removeWord(lockedWord);
  }
});

// ---------- 16. The Restart button ----------
restartButton.addEventListener("click", startGame);

// ---------- 17. Start the first game ----------
startGame();
