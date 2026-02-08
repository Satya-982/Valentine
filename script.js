const text = document.getElementById("text");
const nextBtn = document.getElementById("nextBtn");
const nextContainer = document.getElementById("nextContainer");
const choiceContainer = document.getElementById("choiceContainer");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const cuteMsg = document.getElementById("cuteMsg");
const card = document.querySelector(".card");

let step = 0;
let detached = false;

// Slide flow
nextBtn.addEventListener("click", () => {
    step++;

    if (step === 1) {
        text.textContent = "I have something to say";
    }

    if (step === 2) {
        text.textContent = "Will you be my Valentine";
        nextContainer.classList.add("hidden");
        choiceContainer.classList.remove("hidden");
        enableNoEscape();
    }
});

// Enable escape only on slide 3
function enableNoEscape() {
    noBtn.addEventListener("mouseenter", escapeNo);
    noBtn.addEventListener("touchstart", (e) => {
        e.preventDefault();
        escapeNo();
    });
}

function escapeNo() {
    // Detach ONLY once
    if (!detached) {
        const btnRect = noBtn.getBoundingClientRect();
        const cardRect = card.getBoundingClientRect();

        noBtn.style.position = "absolute";
        noBtn.style.left = (btnRect.left - cardRect.left) + "px";
        noBtn.style.top = (btnRect.top - cardRect.top) + "px";

        detached = true;
    }

    const maxX = card.clientWidth - noBtn.clientWidth - 10;
    const maxY = card.clientHeight - noBtn.clientHeight - 10;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    // Message follows No
    cuteMsg.style.left = (x + noBtn.clientWidth / 2 - 45) + "px";
    cuteMsg.style.top = (y + noBtn.clientHeight + 8) + "px";
    cuteMsg.style.display = "block";
}

// YES click
yesBtn.addEventListener("click", () => {
    text.innerHTML =
        "YAY!! 💖<br><span style='font-size:1.2rem;color:#e91e63;'>Happy Valentine’s Day 💝</span>";
    choiceContainer.classList.add("hidden");
    cuteMsg.style.display = "none";
});
