// JavaScript Document – Trainmore namaak FED 25/26
// Opzet met hulp van Claude (AI) – zie bronnenlijst in README.md

/***********************/
/* MENU OPENEN/SLUITEN */
/***********************/
// JS 3-stap: querySelector -> addEventListener -> classList

// 1. elementen selecteren
const menuButton = document.querySelector("header button");
const menu = document.querySelector("header nav");

// 2. functie die het menu open/dicht zet
function toggleMenu() {
	menu.classList.toggle("open");

	// voor screenreaders: aangeven of het menu open is
	const isOpen = menu.classList.contains("open");
	menuButton.setAttribute("aria-expanded", isOpen);
}

// 3. luisteren naar een klik op de knop
menuButton.addEventListener("click", toggleMenu);

// extra (toetsenbord): menu sluiten met Escape
document.addEventListener("keydown", function (event) {
	if (event.key === "Escape" && menu.classList.contains("open")) {
		toggleMenu();
		menuButton.focus();
	}
});
