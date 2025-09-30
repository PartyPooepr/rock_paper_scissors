// function to chose a random number from (0, 1, 2)
function getComputerChoice(max=3) {
    let computerChoice;
    let randomNumber = Math.floor(Math.random() * max);
    // now assign the random chosen number to either rock, paper or scissors
    if (randomNumber == 0) {
        computerChoice = 'rock';
    }
    else if (randomNumber == 1) {
        computerChoice = 'paper';
    }
    else {
        computerChoice = 'scissors'
    }

    return computerChoice;
};

// variables for scores for both computer and human
let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    // select the result for the choices of human and computer
    const result = document.querySelector('#result'); 

    // select the result of runscore
    const runscore = document.querySelector('#runscore');

    // conditional to find winner and increase the score of the winner
    if (humanChoice == 'rock' && computerChoice == 'paper') {
        computerScore ++;
        result.textContent = `Computer wins! => Computer: ${computerChoice} vs Human: ${humanChoice}`;
        runscore.textContent = `Score => Computer: ${computerScore} | Human: ${humanScore}`;
    }
    else if (humanChoice == 'rock' && computerChoice == 'scissors') {
        humanScore ++;
        result.textContent = `Human wins! => Human: ${humanChoice} vs Computer: ${computerChoice}`;
        runscore.textContent = `Score => Human: ${humanScore} | Computer: ${computerScore}`;
    }
    else if (humanChoice == 'paper' && computerChoice == 'scissors') {
        computerScore ++;
        result.textContent = `Computer wins! => Computer: ${computerChoice} vs Human: ${humanChoice}`;
        runscore.textContent = `Score => Computer: ${computerScore} | Human: ${humanScore}`;

    }
    else if (humanChoice == 'paper' && computerChoice == 'rock') {
        humanScore ++;
        result.textContent = `Human wins! => Human: ${humanChoice} vs Computer: ${computerChoice}`;
        runscore.textContent = `Score => Human: ${humanScore} | Computer: ${computerScore}`;
    }
    else if (humanChoice == 'scissors' && computerChoice == 'paper') {
        humanScore ++;
        result.textContent = `Human wins! => Human: ${humanChoice} vs Computer: ${computerChoice}`;
        runscore.textContent = `Score => Human: ${humanScore} | Computer: ${computerScore}`;
    }
    else if (humanChoice == 'scissors' && computerChoice == 'rock') {
        computerScore ++;
        result.textContent = `Computer wins! => Computer: ${computerChoice} vs Human: ${humanChoice}`;
        runscore.textContent = `Score => Computer: ${computerScore} | Human: ${humanScore}`;

    }
    else {
        result.textContent = `It's a dang tie! => Both picked ${computerChoice}`;
        runscore.textContent = `Score => Computer: ${computerScore} | Human: ${humanScore}`;
    }
};

// event listeners
const buttons = document.querySelectorAll('button');

buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
        let humanChoice = button.id;
        let computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
        firstToFive(humanScore, computerScore);
    });
});

function firstToFive(humanScore, computerScore) {

    // select winner
    const winner = document.querySelector('#winner');

    let diff = Math.abs(humanScore - computerScore);

    if (humanScore === 5) {
        winner.textContent = `Human Won with a difference of ${diff}!`
    }
    else if (computerScore === 5) {
        winner.textContent = `Computer Won with a difference of ${diff}!`
    };
};