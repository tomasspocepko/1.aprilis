document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('reveal-btn');
    const title = document.querySelector('.title');
    const message = document.getElementById('message');
    const card = document.querySelector('.glass-card');

    let isRevealed = false;

    function updateText(newTitle, newMessage, isWarning) {
        title.classList.remove('fade-in');
        message.classList.remove('fade-in');
        title.classList.add('fade-out');
        message.classList.add('fade-out');
        
        setTimeout(() => {
            title.textContent = newTitle;
            message.innerHTML = newMessage;
            
            if (isWarning) {
                // Warning style
                title.style.background = "none";
                title.style.color = "#ef4444";
                title.style.webkitBackgroundClip = "initial";
            } else {
                // Reset to normal gradient (using empty string to fall back to CSS)
                title.style.background = "";
                title.style.color = "";
                title.style.webkitBackgroundClip = "";
            }
            
            title.classList.remove('fade-out');
            message.classList.remove('fade-out');
            title.classList.add('fade-in');
            message.classList.add('fade-in');
        }, 400);
    }

    btn.addEventListener('click', () => {
        if (!isRevealed) {
            isRevealed = true;
            
            // Hide button
            btn.style.transition = 'all 0.4s ease';
            btn.style.transform = 'scale(0.8)';
            btn.style.opacity = '0';
            
            setTimeout(() => {
                btn.style.display = 'none';
                updateText("Sistēmas brīdinājums! ⚠️", "Atklāta aizdomīga darbība... Tiek sākta datu kopēšana un sūtīšana uz mākoņserveri.", true);
                
                setTimeout(() => {
                    updateText("Lejupielādē datus...", "Tavi faili un interneta pārlūka vēsture tiek sūtīta hakeriem... (68% Pabeigts) 📡", true);
                    
                    setTimeout(() => {
                        updateText("Gandrīz gatavs...", "Paldies par sadarbību! Visi tavi atslēgvārdi un paroles ir veiksmīgi nosūtītas. 💸", true);
                        
                        setTimeout(() => {
                            // Final reveal
                            updateText("Aprīl, aprīl! 🤡🎉", "Piedod, maza izjokošana! 😅<br>Tikai atceries – šodien nevienam nedrīkst ticēt!<br><br> ✨ Priecīgu un jautru 1. aprīli! ✨", false);
                            
                            // Adjust card size smoothly
                            card.style.padding = "4rem 3rem";
                            
                            // Trigger Confetti
                            fireConfetti();
                        }, 3000);
                    }, 3000);
               }, 3000);
            }, 400);
        }
    });

    function fireConfetti() {
        const duration = 4000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        const interval = setInterval(function() {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            
            // Fire from opposite sides
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } 
            }));
            confetti(Object.assign({}, defaults, { 
                particleCount, 
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } 
            }));
        }, 250);
        
        // Also fire a big burst from the center bottom
        confetti({
            particleCount: 150,
            spread: 100,
            origin: { y: 0.9 },
            zIndex: 100,
            startVelocity: 50
        });
    }
});
