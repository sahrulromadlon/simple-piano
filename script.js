document.addEventListener("DOMContentLoaded", () => {
  const keys = document.querySelectorAll(".key");

  const SOUND_MAP = {
    C: "c.wav",
    D: "d.wav",
    E: "e.wav",
    F: "f.wav",
    A: "a.wav",
  };

  const KEYBOARD_MAP = {
    a: "C",
    s: "D",
    d: "E",
    f: "F",
    g: "A",
  };

  const ACTIVE_DURATION = 150;

  const audioCache = {};

  function playSound(note) {
    const file = SOUND_MAP[note];
    if (!file) return;

    if (!audioCache[note]) {
      audioCache[note] = new Audio(`assets/${file}`);
    }

    const audio = audioCache[note];
    audio.currentTime = 0;
    audio.play();
  }

  function activateKey(note) {
    keys.forEach((key) => {
      if (key.textContent.trim() === note) {
        key.classList.add("playing");

        setTimeout(() => {
          key.classList.remove("playing");
        }, ACTIVE_DURATION);
      }
    });
  }

  keys.forEach((key) => {
    key.addEventListener("click", () => {
      const note = key.textContent.trim();
      playSound(note);
      activateKey(note);
    });
  });

  document.addEventListener("keydown", (e) => {
    const note = KEYBOARD_MAP[e.key.toLowerCase()];
    if (!note) return;

    playSound(note);
    activateKey(note);
  });
});
