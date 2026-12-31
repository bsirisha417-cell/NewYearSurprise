const questions = [
  {
    text: "What makes our moments special?",
    options: ["Our laughter", "Our phones", "Our fights"],
    correct: 0,
    reaction: "🥹💖 Our laughter is precious!"
  },
  {
    text: "What do I like more?",
    options: ["Chocolates", "You", "Clothes"],
    correct: 1,
    reaction: "🥰✨ I love you so much, Nana!"
  },
  {
    text: "What is my favourite thing about you?",
    options: ["Your smile", "Your hair", "Your potta"],
    correct: 2,
    reaction: "😍🌸 Your potta is beautiful, especially the way it touches the petrol tank!"
  },
  {
    text: "What will I always dream of?",
    options: ["Watching you", "Fighting with you", "Spending time with you"],
    correct: 1,
    reaction: "🫂❤️ Fighting with you means so much to me, Nana!"
  },
  {
    text: "Who is this surprise for?",
    options: ["Everyone", "Nobody", "Dear Nana"],
    correct: 2,
    reaction: "🥹💕 Yes! This is just for you!"
  }
];

const element = id => document.getElementById(id);
let current = 0;

element("start").addEventListener("click", () => {
  element("welcomePage").hidden = true;
  element("quiz").hidden = false;
  showQuestion();
});

function showQuestion() {
  const q = questions[current];

  element("progress").textContent =
    `Question ${current + 1} of ${questions.length}`;

  element("question").textContent = q.text;
  element("options").replaceChildren();
  element("reaction").textContent = "";
  element("next").hidden = true;

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;

    button.addEventListener("click", () => {
      if (index === q.correct) {
        element("reaction").textContent = q.reaction;

        element("options").querySelectorAll("button")
          .forEach(b => b.disabled = true);

        element("next").hidden = false;
        element("next").textContent =
          current === questions.length - 1
            ? "Open Surprise 🎁"
            : "Next 💕";
      } else {
        element("reaction").textContent = "🥺 Try again, Nana!";
        button.disabled = true;
      }
    });

    element("options").appendChild(button);
  });
}

element("next").addEventListener("click", () => {
  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    element("quiz").hidden = true;
    element("surprise").hidden = false;

    element("finalMessage").textContent = `
Happy New Year, Dear Nana! ❤️

Thank you for being such a special part of my life.
I hope this year brings you endless smiles, love and happiness.

Nenu ninnu chala ishtapadutunnanu! 🥰
Nv lekunda nenu undalenu Nana! 😘💖

Nitho godava padina prathi sari I feel very bad. 😔
Nitho matladakudadhu ani anukuntanu, kani nitho matladakunda undalekapothunnanu. 🥺

I can't express all my love in words, but I will always try to express it through my actions. 💖

I love you so much, Nana! 🥰💖
    `.trim();
  }
});

const gift = element("giftBox");

if (gift) {
  gift.addEventListener("click", () => {
    gift.hidden = true;
    element("giftMessage").hidden = false;

    const effects = element("effects");
    if (!effects) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const emojis = ["🎈", "💖", "💕", "✨", "🌸", "🥰"];

    for (let i = 0; i < 45; i++) {
      const particle = document.createElement("span");
      particle.className = "particle";
      particle.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

      particle.style.setProperty(
        "--x", `${(Math.random() - 0.5) * window.innerWidth}px`
      );

      particle.style.setProperty(
        "--y", `${-50 - Math.random() * window.innerHeight * 0.5}px`
      );

      effects.appendChild(particle);
      particle.addEventListener("animationend", () => particle.remove());
    }
  }, { once: true });
}
const sky = document.createElement("div");
sky.id = "sky";
sky.setAttribute("aria-hidden", "true");
document.body.appendChild(sky);

const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

function floatingHeart() {
  if (reduceMotion.matches) return;

  const item = document.createElement("span");
  const symbols = ["💖", "✨", "💕", "⭐", "🌸"];

  item.className = "sky-item";
  item.textContent =
    symbols[Math.floor(Math.random() * symbols.length)];

  item.style.left = Math.random() * 95 + "%";
  item.style.fontSize = 16 + Math.random() * 20 + "px";
  item.style.setProperty("--duration", "8s");

  sky.appendChild(item);
  item.addEventListener("animationend", () => item.remove());
}

setInterval(floatingHeart, 700);

function fireworks() {
  if (reduceMotion.matches) return;

  const colors = ["#ff69b4", "#ffd700", "#ffffff", "#c084fc"];

  for (let burst = 0; burst < 3; burst++) {
    setTimeout(() => {
      const x = 15 + Math.random() * 70;
      const y = 15 + Math.random() * 40;
      const color = colors[Math.floor(Math.random() * colors.length)];

      for (let i = 0; i < 24; i++) {
        const spark = document.createElement("span");
        const angle = (i / 24) * Math.PI * 2;
        const distance = 60 + Math.random() * 80;

        spark.className = "firework";
        spark.style.left = x + "%";
        spark.style.top = y + "%";
        spark.style.background = color;
        spark.style.boxShadow = `0 0 12px ${color}`;

        spark.style.setProperty("--dx", Math.cos(angle) * distance + "px");
        spark.style.setProperty("--dy", Math.sin(angle) * distance + "px");

        sky.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove());
      }
    }, burst * 400);
  }
}

const giftButton = document.getElementById("giftBox");

if (giftButton) {
  giftButton.addEventListener("click", fireworks, { once: true });
}