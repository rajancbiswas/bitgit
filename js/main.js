// Created By:
//  ********************
//  ThemeAdcart
//  themeadcart.com
//  *******************



jQuery(document).ready(($) => {
	$(".quantity").on("click", ".plus", function (e) {
		let $input = $(this).prev("input.qty");
		let val = parseInt($input.val());
		$input.val(val + 1).change();
	});

	$(".quantity").on("click", ".minus", function (e) {
		let $input = $(this).next("input.qty");
		var val = parseInt($input.val());
		if (val > 0) {
			$input.val(val - 1).change();
		}
	});
});


$(document).ready(function () {
	$("ul.tabs li").click(function () {
		var tab_id = $(this).attr("data-tab");

		$("ul.tabs li").removeClass("current");
		$(".tab-content").removeClass("current");

		$(this).addClass("current");
		$("#" + tab_id).addClass("current");
	});
});

$(document).ready(function () {
	$("ul.dash li").click(function () {
		var dash_id = $(this).attr("data-dash");

		$("ul.dash li").removeClass("current");
		$(".dash-content").removeClass("current");

		$(this).addClass("current");
		$("#" + dash_id).addClass("current");
	});
});


// Similar Slider Swiper
var swiper = new Swiper(".mySimilarr", {
	loop: true,
	mousewheel: false,
	slidesPerView: 1,
	spaceBetween: 1,
	centeredSlides: false,
	breakpoints: {
		
		1126: {
			slidesPerView: 1,
			spaceBetween: 1,

		},
	},
	autoplay: false,
	pagination: {
		// el: ".swiper-pagination",
		clickable: true,
	},

	// Navigation arrows
	navigation: {
		nextEl: ".similarnext",
		prevEl: ".similarprev",
	},
});

// Similar Slider Swiper

// Slider Swiper
var swiper = new Swiper(".mySlider", {
loop: true,
mousewheel: false,
slidesPerView: 1,
spaceBetween: 1,
centeredSlides: false,
breakpoints: {
	210: {
		slidesPerView: 1,
		spaceBetween: 21,
	},

	503: {
		slidesPerView: 1,
		spaceBetween: 10,
	},
	580: {
		slidesPerView: 1,
		spaceBetween: 21,
	},

	740: {
		slidesPerView: 1,
		spaceBetween: 10,
	},
	840: {
		slidesPerView: 1,
		spaceBetween: 10,
	},
	1040: {
		slidesPerView: 1,
		spaceBetween: 21,
	},
	1126: {
		slidesPerView: 1,
		spaceBetween: 21,
	},
},
autoplay: {
	delay: 5000,
	disableOnInteraction: false,
	pauseOnMouseEnter: true,
},
pagination: {
	el: ".swiper-pagination",
	clickable: true,
},

// Navigation arrows
navigation: {
	nextEl: '.slide-next',
	prevEl: '.slide-prev',
},
});

// Slider Swiper



// Special Slider Swiper
var swiper = new Swiper(".mySpecial", {
loop: true,
mousewheel: false,
slidesPerView: 1,
spaceBetween: 1,
centeredSlides: false,
breakpoints: {
	
	1126: {
		slidesPerView: 1,
		spaceBetween: 1,

	},
},
autoplay: false,
pagination: {
	// el: ".swiper-pagination",
	clickable: true,
},

// Navigation arrows
navigation: {
	nextEl: ".specialnext",
	prevEl: ".specialprev",
},
});

// Special Slider Swiper

//Currency and language
document.querySelectorAll('.dropdown-menu a').forEach(function (item) {
	item.addEventListener('click', function (event) {
		event.preventDefault();
		const parent = this.closest('.dropdown');
		const selectedValue = this.getAttribute('data-currency') || this.getAttribute('data-lang');
		parent.querySelector('a').innerHTML = `${selectedValue} <i class="fa-solid fa-chevron-down"></i>`;
		
		if (this.getAttribute('data-currency')) {
			localStorage.setItem('selectedCurrency', selectedValue);
			updatePrices(selectedValue);
		} else if (this.getAttribute('data-lang')) {
			localStorage.setItem('selectedLanguage', selectedValue);
			updateLanguage(selectedValue);
		}
	});
});

// Load saved preferences
const savedCurrency = localStorage.getItem('selectedCurrency');
if (savedCurrency) {
	document.querySelector('#currencyDropdown').innerHTML = `${savedCurrency} <i class="fa-solid fa-chevron-down"></i>`;
	updatePrices(savedCurrency);
}

const savedLanguage = localStorage.getItem('selectedLanguage');
if (savedLanguage) {
	document.querySelector('#languageDropdown').innerHTML = `${savedLanguage} <i class="fa-solid fa-chevron-down"></i>`;
	updateLanguage(savedLanguage);
}

function updatePrices(currency) {
}

function updateLanguage(language) {

}





//Tab
function openTab(event, tabId) {
var i, tabContent, tabButtons;

// Hide all tab content
tabContent = document.getElementsByClassName("tab");
for (i = 0; i < tabContent.length; i++) {
	tabContent[i].style.display = "none";
}

// Remove the active class from all tab buttons
tabButtons = document.getElementsByClassName("tab-button");
for (i = 0; i < tabButtons.length; i++) {
	tabButtons[i].className = tabButtons[i].className.replace(" active", "");
}

// Show the current tab and add an "active" class to the button that opened the tab
document.getElementById(tabId).style.display = "block";
event.currentTarget.className += " active";
}

// By default, open the first tab
document.addEventListener("DOMContentLoaded", function() {
document.querySelector(".tab-button").click();
});




// Search
document.getElementById('search-button').addEventListener('click', function() {
const searchBar = document.querySelector('.absulate-search');

	if (searchBar.classList.contains('visible')) {
		searchBar.classList.remove('visible');
	} else {
		searchBar.classList.add('visible');
		searchBar.querySelector('input').focus();
	}

});

//category
document.getElementById('fabars').addEventListener('click', function() {
	const catbar = document.querySelector('.absulate-category');
	if (window.innerWidth <= 847) {
		if (catbar.classList.contains('visible')) {
			catbar.classList.remove('visible');
		} else {
			catbar.classList.add('visible');
			catbar.querySelector('input').focus();

		}
	}
});


