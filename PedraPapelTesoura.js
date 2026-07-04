let humanScore = 0;
let computerScore = 0;

const resultado = document.getElementById("resultado");
const placar = document.getElementById("placar");
const vencedor = document.getElementById("vencedor");

function getComputerChoice() {
    return Math.floor(Math.random() * 3);
}
function desativarBotoes() {
    document.getElementById("pedra").disabled = true;
    document.getElementById("papel").disabled = true;
    document.getElementById("tesoura").disabled = true;
}

function getChoiceName(choice) {
    if (choice === 0) return "Pedra";
    else if (choice === 1) return "Papel";
    else return "Tesoura";
};
function playRound(humanChoice) {
    const computerChoice = getComputerChoice();
    const computerName = getChoiceName(computerChoice);

    let mensagem = '';
    if (humanChoice === computerName) {
        mensagem = `Empate! Ambos escolheram ${humanChoice}.`;
    } else if (
        (humanChoice === "Pedra" && computerName === "Tesoura") ||
        (humanChoice === "Papel" && computerName === "Pedra") ||
        (humanChoice === "Tesoura" && computerName === "Papel")
    ) {
        humanScore++;
        mensagem = `Você ganhou! ${humanChoice} vence ${computerName}.`;
    } else {
        computerScore++;
        mensagem = `Você perdeu! ${computerName} vence ${humanChoice}.`;
    }
    
    resultado.textContent = mensagem;
    placar.textContent = `Placar: Humano ${humanScore} x Computador ${computerScore}`;
    if (humanScore === 5 || computerScore === 5) {
        vencedor.textContent = humanScore === 5 ? "Você venceu o jogo!" : "O computador venceu o jogo!";
        desativarBotoes();
    }
}
document.getElementById("pedra").addEventListener("click", () => playRound("Pedra"));
document.getElementById("papel").addEventListener("click", () => playRound("Papel"));
document.getElementById("tesoura").addEventListener("click", () => playRound("Tesoura"));