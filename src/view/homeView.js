function homeView() {
	const game = getGame();
	let buttonsHtml = "";

	if (game.isWin) {
		return /*HTML*/ `
      <section class="game">
        <h2>🏆 You win!</h2>
        <p>Coolness: <strong>${game.coolness}</strong></p>
        <button onclick="resetGame()">Restart</button>
      </section>
    `;
	}

	if (game.isGameOver) {
		return /*HTML*/ `
      <section class="game">
        <h2>💀 Game Over</h2>
        <p>Coolness: <strong>${game.coolness}</strong></p>
        <button onclick="resetGame()">Restart</button>
      </section>
    `;
	}

	const message = game.currentEvent
		? game.currentEvent.text
		: 'Press "Next event" to start.';

	if (game.currentEvent) {
		if (game.currentEvent.type === "normal") {
			for (let i = 0; i < game.currentEvent.choices.length; i++) {
				const choice = game.currentEvent.choices[i];

				buttonsHtml += /*HTML*/ `
					<button onclick="applyChoice(${i})">${choice.label}</button>
				`;
			}
		}

		if (game.currentEvent.type === "greeting") {
			for (let i = 0; i < greetings.length; i++) {
				buttonsHtml += /*HTML*/ `
					<button onclick="applyGreeting(${i})">${greetings[i]}</button>
				`;
			}
		}
	}

	return /*HTML*/ `
    <section class="game">
      <div class="stats">
        <p><strong>Coolness:</strong> ${game.coolness}</p>
        <p><strong>Streak:</strong> ${game.streak}</p>
      </div>

      <p class="event-text">${message}</p>

	  <div class="choices">${buttonsHtml}</div>

      <div class="controls">
        <button onclick="startNewEvent()">Next event</button>
        <button onclick="resetGame()">Restart</button>
      </div>
    </section>
  `;
}
