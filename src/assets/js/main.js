import AOS from "aos";

function readSavedTheme() {
	try {
		return localStorage.getItem("dark_mode") === "true";
	} catch {
		return document.documentElement.classList.contains("dark");
	}
}

function applyTheme(isDark, persist = false) {
	const root = document.documentElement;

	root.classList.toggle("dark", isDark);
	root.style.colorScheme = isDark ? "dark" : "light";
	window.darkMode = isDark;

	if (persist) {
		try {
			localStorage.setItem("dark_mode", String(isDark));
		} catch {
			// The theme still works when browser storage is unavailable.
		}
	}
}

const stickyClasses = [
	"shadow-[0px_1px_4px_0_rgba(25,33,61,0.06)]",
	"rounded-[20px]",
	"bg-[#ffffff]/65",
	"border-[#ffffff]/65",
	"dark:border-neutral-600/40",
	"dark:bg-neutral-900/60",
	"backdrop-blur-2xl",
	"backdrop-brightness-120",
];

const plainClasses = [
	"shadow-none",
	"border-transparent",
	"rounded-none",
	"bg-transparent",
];

function updateHeader() {
	const header = document.getElementById("header");
	const container = header?.firstElementChild;
	if (!container) return;

	const isSticky = window.scrollY > 48;
	container.classList.remove(...(isSticky ? plainClasses : stickyClasses));
	container.classList.add(...(isSticky ? stickyClasses : plainClasses));
}

window.addEventListener("scroll", updateHeader, { passive: true });

let aosInitialized = false;

function initSite() {
	applyTheme(readSavedTheme());

	for (const themeToggle of [
		document.getElementById("darkToggle"),
		document.getElementById("darkToggleMobile"),
	]) {
		if (!themeToggle || themeToggle.dataset.themeBound) continue;

		themeToggle.dataset.themeBound = "true";
		themeToggle.addEventListener("click", () => {
			const scrollY = window.scrollY;
			applyTheme(!document.documentElement.classList.contains("dark"), true);
			window.scrollTo(0, scrollY);
		});
	}

	updateHeader();

	for (const link of document.querySelectorAll("#menu a")) {
		if (link.pathname === window.location.pathname) {
			link.classList.add("text-neutral-900", "dark:text-white");
			link.setAttribute("aria-current", "page");
		}
	}

	if (aosInitialized) {
		AOS.refreshHard();
	} else {
		AOS.init({
			duration: 400,
			easing: "ease-out-cubic",
			once: true,
			offset: 20,
			delay: 0,
			disable: () =>
			  window.matchMedia("(prefers-reduced-motion: reduce)").matches,
		});
		aosInitialized = true;
	}
}

if (document.readyState === "loading") {
	document.addEventListener("DOMContentLoaded", initSite, { once: true });
} else {
	initSite();
}

document.addEventListener("astro:page-load", initSite);