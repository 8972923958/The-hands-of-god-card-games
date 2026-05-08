// Deck of cards (simplified, just numbers 1-10)
let deck = Array.from({length: 10}, (_, i) => i + 1);

// Shuffle function
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Draw a card from the deck
function drawCard() {
    if (deck.length === 0) {
        document.getElementById("status").textContent = "Deck is empty!";
        return;
    }

    const card = deck.pop();
    const playerHand = document.getElementById("player-hand");

    const cardDiv = document.createElement("div");
    cardDiv.className = "card";
    cardDiv.textContent = card;
    playerHand.appendChild(cardDiv);

    document.getElementById("status").textContent = `You drew a ${card}`;
}

// Event listener for button
document.getElementById("draw-card").addEventListener("click", drawCard);

// Initialize deck
deck = shuffle(deck);
