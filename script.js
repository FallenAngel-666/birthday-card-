document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('open-btn');
    const giftPopup = document.getElementById('gift-popup');
    const cakeScene = document.getElementById('cake-scene');
    const celebrationPopup = document.getElementById('celebration-popup');
    const flames = document.querySelectorAll('.flame');
    const timerDisplay = document.getElementById('timer');
    const typingText = document.querySelector('.typing-text');

    // 1. Scene Transition: Gift -> Cake
    openBtn.addEventListener('click', () => {
        giftPopup.classList.remove('active');
        cakeScene.classList.add('active');

        // Allow 3 seconds to "make a wish"
        setTimeout(() => {
            blowOut();
        }, 3000);
    });

    // 3. Extinguish Candles
    function blowOut() {
        flames.forEach(flame => {
            flame.classList.add('off');
        });

        // Small delay to admire the extinguished candles before celebration
        setTimeout(() => {
            transitionToCelebration();
        }, 1200);
    }

    // 4. Scene Transition: Cake -> Celebration
    function transitionToCelebration() {
        cakeScene.classList.remove('active');
        celebrationPopup.classList.add('active');
        
        // Trigger animations
        setTimeout(() => {
            typingText.classList.add('animate');
            startCelebrationEffects();
        }, 500);
    }

    // 5. High-End Celebration Effects
    function startCelebrationEffects() {
        // A. Premium Confetti
        const end = Date.now() + (10 * 1000); // 10 seconds of confetti

        (function frame() {
            confetti({
                particleCount: 2,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ff007f', '#7f00ff', '#ffd700']
            });
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ff007f', '#7f00ff', '#ffd700']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());

        // B. Continuous Balloons
        for (let i = 0; i < 25; i++) {
            setTimeout(createBalloon, i * 400);
        }
    }

    function createBalloon() {
        const colors = ['#ff007f', '#7f00ff', '#ffd700', '#00d2ff', '#00ff80'];
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        
        // Random properties
        const left = Math.random() * 90 + 5;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const duration = Math.random() * 4 + 6; // 6-10s
        
        balloon.style.left = `${left}vw`;
        balloon.style.backgroundColor = color;
        balloon.style.animationDuration = `${duration}s`;
        
        document.body.appendChild(balloon);

        // Cleanup
        setTimeout(() => {
            balloon.remove();
        }, duration * 1000);
    }
});
