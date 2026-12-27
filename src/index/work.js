require('./index.css');

function load(src) {
    return new Promise((resolve, reject) => {
        const image = new Image();
        image.addEventListener('load', resolve);
        image.addEventListener('error', reject);
        image.src = src;
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const scroller = document.getElementById('scrollbar');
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
        const dBg = step.getAttribute('data-bg');
        const dCTA = step.getAttribute('data-cta');

        if (dBg) {
            load(dBg).then(() => {
                if (activeStep === step) {
                    bg.style.backgroundImage = `url('${dBg}')`;
                }
            });
        }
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
        const rect = scroller.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;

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

    scroller.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateActiveStep();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    scroller.scrollTop = 0;
    activateStep(steps[0]);
});