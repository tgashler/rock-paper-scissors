let humanScore = 0;
let computerScore = 0;
let roundNum = 0;
let rockChoice = document.querySelector(".btnR");
let paperChoice = document.querySelector(".btnP");
let scissorsChoice = document.querySelector(".btnS");
let computerScoreDisplay = document.querySelector("#computerDisplayScore");
let humanScoreDisplay = document.querySelector("#humanDisplayScore");
let humanChoice;
let targetFrame = 0;

const battleRockLeft = document.querySelector(".battleRockLeft")
const battleRockRight = document.querySelector(".battleRockRight")
const buttons = document.querySelector(".buttons")
const anim = document.querySelector(".anim")


function frameCheck(now, info) {
    const frame = Math.round(info.mediaTime * 24);
    if (frame >= targetFrame) {
        anim.pause();
    }
    console.log(frame);
    anim.requestVideoFrameCallback(frameCheck);

}

scissorsChoice.addEventListener("click", () => {
    targetFrame += 11.5;
    anim.play();
    anim.requestVideoFrameCallback(frameCheck);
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
    buttons.classList.add("bounce-away");
    setTimeout(() => {
        battleRockLeft.classList.add("bounceUp");
        battleRockRight.classList.add("bounceUp");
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
    }, 2800);
        setTimeout(() => {
        
    }, 3600);
    
    let humanWinRound = false;
    roundNum++;

    if (humanChoice === "scissors") {
        if (computerChoice === "paper") {
            humanWinRound = true;
        }
    }
    if (humanChoice === "rock") {
        if (computerChoice === "scissors") {
            humanWinRound = true;
        }
    }
    if (humanChoice === "paper") {
        if (computerChoice === "rock") {
            humanWinRound = true;
        }
    }


    if (humanChoice === computerChoice) {
        alert(`Uh oh, it was a tie of ${humanChoice} to ${computerChoice}`)
    }
    else if (humanWinRound === true) {
        humanScore++;
        alert(`You WIN! Your ${humanChoice} beat ${computerChoice}`)
    }
    else {
        computerScore++;
        alert(`You LOSE Your ${humanChoice} lost to ${computerChoice}`)
    }
    computerScoreDisplay.textContent = computerScore;
    humanScoreDisplay.textContent = humanScore;
    console.log(humanScore);
    return;
}

function endGame() {
    if (computerScore > humanScore) {
        alert("YOU SUCK YOU LOSE");
    }

    else if (computerScore === humanScore) {
        alert("BORING its a tie")
    }
    else {
        alert("YOU RULE!! YOU WIN");
    }
}

//playGame();
//endGame();