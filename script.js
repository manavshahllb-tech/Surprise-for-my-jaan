// Navigation between pages
function navigate(url) {
    window.location.href = url;
}

// Floating hearts generation
function createHearts() {
    const container = document.querySelector('.floating-hearts');
    const numHearts = 20;

    for (let i = 0; i < numHearts; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 7}s`;
        heart.style.animationDuration = `${4 + Math.random() * 4}s`;
        container.appendChild(heart);
    }
}

// Music toggle for page 2
function toggleMusic() {
    const player = document.getElementById('musicPlayer');
    const toggleBtn = document.getElementById('musicToggle');
    if (player.classList.contains('hidden')) {
        player.classList.remove('hidden');
        toggleBtn.textContent = '🔈';
    } else {
        player.classList.add('hidden');
        toggleBtn.textContent = '🎵';
    }
}

// Animations setup when document loads
document.addEventListener('DOMContentLoaded', () => {
    createHearts();

    // Setup music toggle if on page 2
    const musicToggle = document.getElementById('musicToggle');
    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusic);
    }

    // Fade in paragraphs one by one on page 1
    const loveLetterText = document.getElementById('loveLetterText');
    if (loveLetterText) {
        const ps = loveLetterText.querySelectorAll('p');
        ps.forEach((p, i) => {
            p.style.animationDelay = `${i * 2}s`;
            p.style.animationFillMode = 'forwards';
            p.style.opacity = 0;
            p.style.animationName = 'fadeInText';
            p.style.animationDuration = '2s';
        });
    }
});