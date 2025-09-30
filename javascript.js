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

// function to play out one round of RPS
function playRound(humanChoice, computerChoice) {
    // conditional to find winner and increase the score of the winner
    if (humanChoice == 'rock' && computerChoice == 'paper') {
        computerScore += 1;
        console.log("Computer wins!");
        console.log(`Computer: ${computerChoice} vs Human: ${humanChoice}`)
    }
    else if (humanChoice == 'rock' && computerChoice == 'scissors') {
        humanScore += 1;
        console.log("Human wins!");
        console.log(`Human: ${humanChoice} vs Computer: ${computerChoice}`)
    }
    else if (humanChoice == 'paper' && computerChoice == 'scissors') {
        computerScore += 1;
        console.log("Computer wins!");
        console.log(`Computer: ${computerChoice} vs Human: ${humanChoice}`)
    }
    else if (humanChoice == 'paper' && computerChoice == 'rock') {
        humanScore += 1;
        console.log("Human wins!");
        console.log(`Human: ${humanChoice} vs Computer: ${computerChoice}`)
    }
    else if (humanChoice == 'scissors' && computerChoice == 'paper') {
        humanScore += 1;
        console.log("Human wins!");
        console.log(`Human: ${humanChoice} vs Computer: ${computerChoice}`)
    }
    else if (humanChoice == 'scissors' && computerChoice == 'rock') {
        computerScore += 1;
        console.log("Computer wins!");
        console.log(`Computer: ${computerChoice} vs Human: ${humanChoice}`)
    }
    else {
        console.log("It's a tie")
        console.log(`Computer: ${computerChoice} vs Human: ${humanChoice}`)
    }
};

// event listeners
const buttons = document.querySelectorAll('button');

buttons.forEach((button) => {
    button.addEventListener('click', (e) => {
        let humanChoice = button.id;
        let computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    });
});