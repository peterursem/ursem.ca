require('./index.css');

function load(src) {
	return new Promise((resolve, reject) => {
		const image = new Image();
		image.addEventListener('load', resolve);
		image.addEventListener('error', reject);
		image.src = src;
	});
}

function setThemeColor(colour) {
  let meta = document.querySelector('meta[name="theme-color"]');
  
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    document.head.appendChild(meta);
  }
  
  document.documentElement.style.backgroundColor = colour;
  meta.setAttribute("content", colour);
}

document.addEventListener("DOMContentLoaded", () => {
	const work = document.getElementById('work');
	const steps = Array.from(document.querySelectorAll('.work-step'));
	const bg = document.getElementById('work-bg');
	const title = document.getElementById('work-title');
	const date = document.getElementById('work-date');
	const text = document.getElementById('work-text');
	const ctaButton = document.getElementById('work-cta');

	let activeStep = null;
	let ticking = false;

	function activateStep(step) {
		if (!step || step === activeStep) return;
		activeStep = step;

		const dTitle = step.getAttribute('data-title');
		const dDate = step.getAttribute('data-date');
		const dText = step.getAttribute('data-text');
		const dCTA = step.getAttribute('data-cta');
		const dBg = step.getAttribute('data-bg');
		const dColour = step.getAttribute('data-colour');

		if (dBg) {
			load(dBg).then(() => {
				if (activeStep === step) {
					bg.style.backgroundImage = `url('${dBg}')`;
				}
			});
		} else {
			bg.style.backgroundImage = 'none';
		}
		bg.style.backgroundColor = dColour || '#0e1015';
		setThemeColor(dColour || '#0e1015');

		if (dTitle) title.textContent = dTitle;
		if (dDate) date.textContent = dDate;
		if (dText) text.textContent = dText;

		if (dCTA) {
			ctaButton.href = dCTA;
			ctaButton.style.display = '';
		} else {
			ctaButton.style.display = 'none';
		}

		steps.forEach(s => s.classList.remove('active'));
		step.classList.add('active');
	}

	function updateActiveStep() {
		const centerY = window.innerHeight / 2;

		let closest = steps[0];
		let minDistance = Infinity;

		for (const step of steps) {
			const stepRect = step.getBoundingClientRect();
			const stepCenter = stepRect.top + stepRect.height / 2;
			const distance = Math.abs(stepCenter - centerY);
			if (distance < minDistance) {
				minDistance = distance;
				closest = step;
			}
		}

		activateStep(closest);
	}

	window.addEventListener('scroll', () => {
		if (!ticking) {
			requestAnimationFrame(() => {
				updateActiveStep();
				ticking = false;
			});
			ticking = true;
		}
	}, { passive: true });

	updateActiveStep();
});