const app = document.getElementById("app");

const greetings = ["Cool nod", "Fist bump", "High five"];

const game = {
	coolness: 50,
	streak: 0,
	currentEvent: null,
	correctGreetingIndex: null,
	isGameOver: false,
	isWin: false,
};

const normalEvents = [
	{
		type: "normal",
		text: "You found stylish sunglasses at a gas station.",
		choices: [
			{ label: "Put them on", coolnessChange: 10 },
			{ label: "Ignore them", coolnessChange: -10 },
		],
	},
	{
		type: "normal",
		text: "A police car appears behind you.:",
		choices: [
			{ label: "Stop the car", coolnessChange: -100 },
			{ label: "Drive away", coolnessChange: 20 },
		],
	},
	{
		type: "normal",
		text: "A guy in a tuned Honda pulls up next to you at a red light and revs his engine.",
		choices: [
			{
				label: "Rev back confidently - you drive a Mercedes",
				coolnessChange: 30,
			},
			{ label: "Ignore him and sip your milkshake", coolnessChange: -5 },
		],
	},
	{
		type: "normal",
		text: "Your coffee starts spilling while driving.",
		choices: [
			{ label: "Catch it like a pro", coolnessChange: 10 },
			{ label: "Panic and spill everything", coolnessChange: -10 },
		],
	},
	{
		type: "normal",
		text: "You pull into a drive-thru and everyone inside stares at your car.",
		choices: [
			{ label: "Smile and nod like a legend", coolnessChange: 15 },
			{ label: "Pretend you didn't notice", coolnessChange: 0 },
		],
	},
	{
		type: "normal",
		text: "There is a very tight parking spot with people watching.",
		choices: [
			{ label: "Perfect reverse parking", coolnessChange: 20 },
			{ label: "Park somewhere else", coolnessChange: -5 },
		],
	},
	{
		type: "normal",
		text: "Your favorite song starts blasting on the radio.",
		choices: [
			{ label: "Turn it up and vibe", coolnessChange: 10 },
			{ label: "Turn it down and focus", coolnessChange: 0 },
		],
	},
];

const greetingEvents = [
	{
		type: "greeting",
		text: "An old friend from school waves at you from the sidewalk.",
	},
	{
		type: "greeting",
		text: "A fellow car enthusiast nods at you from another car.",
	},
	{
		type: "greeting",
		text: "A random pedestrian gives you a friendly look.",
	},
	{
		type: "greeting",
		text: "Someone at the gas station recognizes your car and smiles.",
	},
	{
		type: "greeting",
		text: "A biker pulls up next to you and gives a respectful nod.",
	},
];
