// Custom JavaScript for Kill Shot Landing Page

// Initialize carousel with custom options
const carouselBooks = document.querySelector("#carouselBooks");

if (carouselBooks) {
	const carousel = new bootstrap.Carousel(carouselBooks, {
		interval: 3000,
		wrap: true
	});
}

// Form validation
const buyNowForm = document.querySelector("form");

if (buyNowForm) {
	buyNowForm.addEventListener('submit', function(event) {
		if (!buyNowForm.checkValidity()) {
			event.preventDefault();
			event.stopPropagation();
		}
		buyNowForm.classList.add('was-validated');
	}, false);
}

