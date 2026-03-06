function getGame() {
	return game;
}

function clampCoolness() {
	if (game.coolness > 100) game.coolness = 100;
	if (game.coolness < 0) game.coolness = 0;
}

function updateEndgame() {
	game.isWin = game.coolness >= 100;
	game.isGameOver = game.coolness <= 0;
}

function resetGame() {
	game.coolness = 50;
	game.streak = 0;
	game.currentEvent = null;
	game.correctGreetingIndex = null;
	game.isGameOver = false;
	game.isWin = false;
	updateView();
}

function pickRandom(list) {
	const index = Math.floor(Math.random() * list.length);
	return list[index];
}

function startNewEvent() {
	if (game.isWin || game.isGameOver) return;

	const isGreeting = Math.random() < 0.3;

	if (isGreeting) {
		game.currentEvent = pickRandom(greetingEvents);
		game.correctGreetingIndex = Math.floor(Math.random() * greetings.length);
	} else {
		game.currentEvent = pickRandom(normalEvents);
		game.correctGreetingIndex = null;
	}
	updateView();
}

function applyChoice(choiceIndex) {
	if (game.isWin || game.isGameOver) return;
	if (!game.currentEvent) return;
	if (game.currentEvent.type !== "normal") return;

	const choice = game.currentEvent.choices[choiceIndex];
	if (!choice) return;

	game.coolness += choice.coolnessChange;
	clampCoolness();
	updateEndgame();

	game.currentEvent = null;
	updateView();
}

function applyGreeting(greetingIndex) {
	if (game.isWin || game.isGameOver) return;
	if (!game.currentEvent) return;
	if (game.currentEvent.type !== "greeting") return;

	if (greetingIndex === game.correctGreetingIndex) {
		game.streak += 1;
		game.coolness += 10 + 5 * game.streak;
	} else {
		game.streak = 0;
		game.coolness -= 15;
	}

	clampCoolness();
	updateEndgame();

	game.currentEvent = null;
	game.correctGreetingIndex = null;
	updateView();
}
