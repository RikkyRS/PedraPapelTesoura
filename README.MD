# Pedra Papel Tesoura 

Jogo de Pedra, Papel e Tesoura para ser jogado no console do navegador, 
desenvolvido em JavaScript puro.

## Como jogar

1. Abra o arquivo `index.html` no navegador
2. Abra o console do navegador (`F12 → Console`)
3. Digite seu número e pressione Enter:
   - `0` → Pedra
   - `1` → Papel  
   - `2` → Tesoura
4. O computador escolhe automaticamente e o resultado é exibido

## Regras

| Escolha | Ganha de | Perde para |
|---------|----------|------------|
| Pedra   | Tesoura  | Papel |
| Papel   | Pedra    |  Tesoura |
| Tesoura | Papel    |  Pedra |

## Como foi desenvolvido

O projeto foi construído seguindo uma metodologia de pseudocódigo primeiro — 
a lógica foi mapeada em português antes de ser traduzida para JavaScript. 
Essa abordagem ajuda a separar o raciocínio lógico da sintaxe da linguagem.

**Fluxo do jogo:**
1. Computador gera número aleatório entre 0 e 2
2. O número é convertido em string 
3. Jogador digita sua escolha no console
3. Lógica compara as escolhas e determina o vencedor
4. Resultado é exibido no console

## Tecnologias
- JavaScript (ES6+)
- Console API do navegador

## Aprendizados
- Lógica condicional e estruturas de decisão
- Geração de números aleatórios com `Math.random()`
- Entrada de dados via `prompt()`
- Pseudocódigo como etapa de planejamento antes de codar
