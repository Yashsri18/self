const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const scenes = document.querySelectorAll(".scene");
const form = document.getElementById("detailsForm");
const summaryText = document.getElementById("summaryText");

const showScene = (step) => {
  scenes.forEach((scene) => {
    scene.classList.toggle("hidden", scene.dataset.step !== step);
  });
};

const setNoButtonFixedAtCurrent = () => {
  const rect = noBtn.getBoundingClientRect();
  noBtn.style.position = "fixed";
  noBtn.style.left = `${rect.left}px`;
  noBtn.style.top = `${rect.top}px`;
  noBtn.style.transform = "translate(0, 0)";
};

const moveNoButton = () => {
  if (noBtn.style.position !== "fixed") {
    setNoButtonFixedAtCurrent();
  }
  const btnRect = noBtn.getBoundingClientRect();
  const padding = 16;
  const maxX = window.innerWidth - btnRect.width;
  const maxY = window.innerHeight - btnRect.height;
  const minX = padding;
  const minY = padding;
  const maxXSafe = Math.max(minX, maxX - padding);
  const maxYSafe = Math.max(minY, maxY - padding);
  const x = Math.random() * (maxXSafe - minX) + minX;
  const y = Math.random() * (maxYSafe - minY) + minY;

  requestAnimationFrame(() => {
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  });
};

window.addEventListener("resize", () => {
  // If it has already moved, keep it inside the screen on resize
  if (noBtn.style.position === "fixed") {
    moveNoButton();
  }
});

noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

yesBtn.addEventListener("click", () => {
  showScene("details");
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const movie = document.getElementById("movieInput").value.trim();
  const food = document.getElementById("foodInput").value.trim();

  if (!movie || !food) {
    summaryText.textContent = "Please add both a movie and food choice.";
    showScene("done");
    return;
  }

  const morseMap = {
    a: ".-", b: "-...", c: "-.-.", d: "-..", e: ".", f: "..-.",
    g: "--.", h: "....", i: "..", j: ".---", k: "-.-", l: ".-..",
    m: "--", n: "-.", o: "---", p: ".--.", q: "--.-", r: ".-.",
    s: "...", t: "-", u: "..-", v: "...-", w: ".--", x: "-..-",
    y: "-.--", z: "--..",
    0: "-----", 1: ".----", 2: "..---", 3: "...--", 4: "....-",
    5: ".....", 6: "-....", 7: "--...", 8: "---..", 9: "----.",
    ".": ".-.-.-", ",": "--..--", "?": "..--..", "!": "-.-.--",
    ":": "---...", ";": "-.-.-.", "'": ".----.", "\"": ".-..-.",
    "/": "-..-.", "(": "-.--.", ")": "-.--.-", "&": ".-...",
    "@": ".--.-.", "=": "-...-", "+": ".-.-.", "-": "-....-",
    "_": "..--.-", "$": "...-..-", " ": "/"
  };

  const toMorse = (text) =>
    text
      .toLowerCase()
      .split("")
      .map((ch) => morseMap[ch] || "")
      .filter(Boolean)
      .join(" ");

  const content = `Valentine Movie Night\nMovie: ${movie}\nFood: ${food}\n`;
  const morseContent = toMorse(content);
  const blob = new Blob([morseContent], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "valentine-movie-night-morse.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);

  summaryText.textContent = `Movie: ${movie} | Food: ${food}`;
  showScene("done");
});
