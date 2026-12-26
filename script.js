const startBtn = document.getElementById("startBtn");
const instruction = document.getElementById("instruction");
const countdownEl = document.getElementById("countdown");
const flames = document.querySelectorAll(".flame");
const wishArea = document.getElementById("wishArea");

let started = false;

function createConfetti() {
    const colors = ["#ff66b2", "#ff99cc", "#ff0000", "#ff3399", "#ffffff"];
    for (let i = 0; i < 80; i++) {
        const conf = document.createElement("div");
        conf.classList.add("confetti");
        conf.style.left = Math.random() * 100 + "vw";
        conf.style.top = -10 + "px";
        conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        conf.style.animationDuration = (Math.random() * 3 + 2) + "s";
        document.body.appendChild(conf);
    }
}

startBtn.addEventListener("click", () => {
    if (started) return;
    started = true;
    startBtn.classList.add("hidden");
    instruction.textContent = "Mish, make your wish...";

    setTimeout(() => {
        let count = 3;
        countdownEl.textContent = count;
        countdownEl.classList.add("show");

        const timer = setInterval(() => {
            count--;
            if (count > 0) {
                countdownEl.textContent = count;
            } else if (count === 0) {
                countdownEl.textContent = "1";
            } else {
                clearInterval(timer);
                countdownEl.classList.remove("show");
                instruction.textContent = "✨ Blow out the candles ✨";

                flames.forEach((flame) => flame.classList.add("off"));

                setTimeout(() => {
                    wishArea.classList.add("show");
                    createConfetti();
                }, 600);
            }
        }, 1200);
    }, 1000);
});
