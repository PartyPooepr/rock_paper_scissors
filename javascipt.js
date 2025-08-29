// function to chose a random number from (0, 1, 2)
function getComputerChoice(max=3) {
    let computerChoice;
    let randomNumber = Math.floor(Math.random() * max);
    // now assign the random chosen number to either rock, paper or scissors
    if (randomNumber == 0) {
        computerChoice = 'Rock';
    }
    else if (randomNumber == 1) {
        computerChoice = 'Paper';
    }
    else {
        computerChoice = 'Scissors'
    }

    return computerChoice;
}

// function to ask human for their choice
function getHumanChoice() {
    let humanChoice = prompt("Please enter your choice in the game\nRock\nPaper\nScissors");
    return humanChoice.toLowerCase()
}

// variables for scores for both computer and human
let humanScore = 0;
let computerScore = 0;
