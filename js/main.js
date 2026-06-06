const navMenu = document.getElementById('nav-menu'),
			navOpen = document.getElementById('nav-open'),
			navClose = document.getElementById('nav-close');

const navLink = document.querySelectorAll('.nav-link');

if (navOpen) {
	navOpen.addEventListener('click', () => {
		navMenu.classList.add('show-menu');
	});
};

if (navClose) {
	navClose.addEventListener('click', () => {
		navMenu.classList.remove('show-menu');
	});
};

function linkAction() {
	const navMenu = document.getElementById('nav-menu');
	navMenu.classList.remove('show-menu');
}
navLink.forEach(e => e.addEventListener('click', linkAction));

// Scroll header script
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
	if (window.scrollY >= 80) {
		header.classList.add('scroll-header');
	} else {
		header.classList.remove('scroll-header');
	}
});




