let humanScore = 0;
let computerScore = 0;

function getComputerChoice(max) {
    return Math.floor(Math.random() * max);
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
    return prompt("Escolha: Pedra, Papel, Tesoura").toLowerCase();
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
        let computerChoice = getComputerChoice(3);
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