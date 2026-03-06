function updateView() {
	app.innerHTML = /*HTML*/ `
		<div class="shell">
			<header class="header">${header()}</header>
			<main id="main" class="card">${homeView()}</main>
		</div>
	`;
}

updateView();
