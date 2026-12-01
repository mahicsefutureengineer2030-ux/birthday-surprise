// 1. Create glowing stars
const stars = document.getElementById("stars");

for (let i = 0; i < 45; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = "✦";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (8 + Math.random() * 15) + "px";
    star.style.animationDelay = Math.random() * 2 + "s";

    stars.appendChild(star);
}

// 2. Open the gift box
let giftOpened = false;

function openGift() {
    if (giftOpened) return;

    giftOpened = true;

    document.getElementById("gift").classList.add("opened");

    document.getElementById("giftHint").textContent =
        "Surprise! Your special message is here! 💖";

    document.getElementById("surprise").classList.remove("hidden");

    celebrate();

    document.getElementById("surprise").scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// 3. Blow birthday candles
let candlesBlown = false;

function blowCandles() {
    const message = document.getElementById("wishMessage");
    const button = document.getElementById("candleButton");

    if (!candlesBlown) {
        candlesBlown = true;

        message.textContent =
            "✨ Your wish has been sent to the universe! 💖";

        button.textContent = "Candles Blown! 🎉";

        document.querySelector(".cake").textContent = "🍰";

        celebrate();
    }
}

// 4. Confetti celebration
function celebrate() {
    const emojis = ["🎉", "💖", "✨", "🎊", "⭐", "🌸"];

    for (let i = 0; i < 60; i++) {
        const piece = document.createElement("span");

        piece.className = "confetti-piece";

        piece.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        piece.style.left = Math.random() * 100 + "vw";
        piece.style.fontSize = (15 + Math.random() * 20) + "px";
        piece.style.animationDuration =
            (2 + Math.random() * 3) + "s";

        document.body.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 5000);
    }
}

// 5. Floating hearts
function createHeart() {
    const heart = document.createElement("span");

    heart.className = "heart";
    heart.textContent = "💗";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 800);