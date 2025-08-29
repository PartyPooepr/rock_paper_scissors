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
}

// function to ask human for their choice
function getHumanChoice() {
    let humanChoice = prompt("Please enter your choice in the game\nRock\nPaper\nScissors");
    return humanChoice.toLowerCase()
}

// function to play out 5 rounds
function playGame() {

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
    }

    // loop to play out 5 rounds
    for (let i = 1; i <= 5; i ++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        console.log(`Round ${i}`);
        playRound(humanSelection, computerSelection);
        console.log(`Score :: Human: ${humanScore} | Computer: ${computerScore}`);
    }

    if (humanScore > computerScore) {
        console.log(`Human Wins! ${humanScore} : ${computerScore}`)
    }
    else if (humanScore > computerScore) {
        console.log(`Computer Wins! ${humanScore} : ${computerScore}`)
    }
    else {
        console.log("It's a dang tie!")
    }
}

// run the game
playGame();