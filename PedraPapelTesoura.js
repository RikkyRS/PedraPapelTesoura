let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    return Math.floor(Math.random() * 3);
}

function getChoiceName(choice) {
    if (choice === 0) {
        return "Pedra";
    } else if (choice === 1) {
        return "Papel";
    } else {
        return "Tesoura";
    }
}

function getHumanChoice() {
    const validChoices = ["pedra", "papel", "tesoura"];
    let choice;
    do {
        choice = prompt("Escolha: Pedra, Papel, Tesoura").toLowerCase().trim();
    } while (!validChoices.includes(choice));
    return choice;
}

function playRounds(humanChoice, computerChoice) {
    const computerName = getChoiceName(computerChoice).toLowerCase();

    if (humanChoice === computerName) {
        return "Empate!";
    } else if (
        (humanChoice === "pedra" && computerName === "tesoura") ||
        (humanChoice === "papel" && computerName === "pedra") ||
        (humanChoice === "tesoura" && computerName === "papel")
    ) {
        humanScore++;
        return "Você ganhou!";
    } else {
        computerScore++;
        return "Você perdeu!";
    }
}

function playGame(rounds) {
    for (let i = 0; i < rounds; i++) {
        let computerChoice = getComputerChoice();
        let humanChoice = getHumanChoice();

        console.log(`Rodada ${i + 1}`);
        console.log(
            `${humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1)} vs ${getChoiceName(computerChoice)}`
        );
        console.log(playRounds(humanChoice, computerChoice));
    }

    console.log(`Placar final: Humano ${humanScore} x Computador ${computerScore}`);
}

playGame(5);