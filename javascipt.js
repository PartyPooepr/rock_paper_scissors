// chose a random number from (0, 1, 2)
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

