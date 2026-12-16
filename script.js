let humanScore = 0;
let computerScore = 0;
let roundNum = 0;
let rockChoice = document.querySelector(".btnR");
let paperChoice = document.querySelector(".btnP");
let scissorsChoice = document.querySelector(".btnS");
let humanChoice;
let targetFrameHuman = 0;
let targetFrameComp = 0;

const battleRockLeft = document.querySelector(".battleRockLeft")
const battleRockRight = document.querySelector(".battleRockRight")
const buttons = document.querySelector(".buttons")
const animHuman = document.querySelector(".animHuman")
const animComp = document.querySelector(".animComp")

const CONFETTI_COLORS = ["#ff595e", "#ffca3a", "#8ac926", "#1982c4", "#6a4c93"];

function launchConfetti(count = 120) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const container = document.createElement("div");
    container.className = "confetti-container";
    container.setAttribute("aria-hidden", "true");

    let remaining = count;

    for (let i = 0; i < count; i++) {
        const piece = document.createElement("div");
        piece.className = "confetti-piece";

        const size = 6 + Math.random() * 8;
        piece.style.setProperty("--x", Math.random() * 100 + "vw");
        piece.style.setProperty("--w", size + "px");
        piece.style.setProperty("--h", size * (0.4 + Math.random() * 0.8) + "px");
        piece.style.setProperty("--color", CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)]);
        piece.style.setProperty("--drift", (Math.random() - 0.5) * 300 + "px");
        piece.style.setProperty("--spin", (Math.random() - 0.5) * 1440 + "deg");
        piece.style.setProperty("--duration", 2 + Math.random() * 2 + "s");
        piece.style.setProperty("--delay", Math.random() * 0.6 + "s");

        piece.addEventListener("animationend", () => {
            piece.remove();
            if (--remaining === 0) container.remove();
        });

        container.appendChild(piece);
    }

    document.body.appendChild(container);
}

function frameCheckHuman(now, info) {
    const frame = Math.round(info.mediaTime * 24);
    if (frame >= targetFrameHuman) {
        animHuman.pause();
    }
    console.log(frame);
    animHuman.requestVideoFrameCallback(frameCheckHuman);
}

function frameCheckComp(now, info) {
    const frame = Math.round(info.mediaTime * 24);
    if (frame >= targetFrameComp) {
        animComp.pause();
    }
    console.log(frame);
    animComp.requestVideoFrameCallback(frameCheckComp);
}

scissorsChoice.addEventListener("click", () => {
    humanChoice = "scissors";
    playRound(humanChoice, getComputerChoice());
})

rockChoice.addEventListener("click", () => {
    humanChoice = "rock";
    playRound(humanChoice, getComputerChoice());
})

paperChoice.addEventListener("click", () => {
    humanChoice = "paper";
    playRound(humanChoice, getComputerChoice());
})

function getComputerChoice() {
    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber === 0) {
        return ("rock");
    }
    else if (randomNumber === 1) {
        return ("paper");
    }
    else {
        return ("scissors");
    }
}

function playRound(humanChoice, computerChoice) {
    buttons.classList.remove("bounceUp")
    buttons.classList.add("bounce-away");
    setTimeout(() => {
        battleRockLeft.classList.toggle("bounceUp");
        battleRockRight.classList.toggle("bounceUp");
    }, 300);
    setTimeout(() => {
        battleRockLeft.textContent = "📄";
        battleRockRight.textContent = "📄";
    }, 1200);
    setTimeout(() => {
        battleRockLeft.textContent = "✂️";
        battleRockRight.textContent = "✂️";
    }, 2000);
    setTimeout(() => {

        let humanWinRound = false;

        if (computerChoice === "rock") {

            battleRockRight.textContent = "🪨";
        }
        if (computerChoice === "paper") {
            battleRockRight.textContent = "📄";
        }
        if (computerChoice === "scissors") {

            battleRockRight.textContent = "✂️";
        }

        if (humanChoice === "scissors") {
            if (computerChoice === "paper") {
                humanWinRound = true;
            }
            battleRockLeft.textContent = "✂️";
        }
        if (humanChoice === "rock") {
            if (computerChoice === "scissors") {
                humanWinRound = true;
            }
            battleRockLeft.textContent = "🪨";
        }
        if (humanChoice === "paper") {
            if (computerChoice === "rock") {
                humanWinRound = true;
            }
            battleRockLeft.textContent = "📄";
        }

        setTimeout(() => {
            if (humanChoice === computerChoice) {
            }
            else if (humanWinRound === true) {
                humanScore++;
                targetFrameHuman += 11.5;
                animHuman.play();
                animHuman.requestVideoFrameCallback(frameCheckHuman);
            }
            else {
                computerScore++;
                targetFrameComp += 11.5;
                animComp.play();
                animComp.requestVideoFrameCallback(frameCheckComp);
            }
            setTimeout(() => {
                battleRockLeft.textContent = "🪨";
                battleRockRight.textContent = "🪨";
                buttons.classList.add("bounceUp")
                buttons.classList.remove("bounce-away");
                battleRockLeft.classList.remove("bounceUp");
                battleRockRight.classList.remove("bounceUp");
                if (computerScore === 5) {
                    alert("you lose hahahaha. Play Again?");
                    window.location.reload();
                }

                if (humanScore === 5) {
                    launchConfetti(250);
                    setTimeout(() => {
                        alert("YOU WIN YAYAYAY. Play Again?")
                        window.location.reload();
                    }, 3000);
                }
            }, 800);

            return;
        }, 800)

    }, 2800);
}

