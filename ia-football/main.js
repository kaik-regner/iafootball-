document.addEventListener('DOMContentLoaded', () => {
    // Reveal Observer
    const observerOptions = {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => revealObserver.observe(el));

    // Hero Stats Count-up Animation (2.5s)
    const animateHeroStats = () => {
        const precisionEl = document.getElementById('stat-precision');
        const usersEl = document.getElementById('stat-users');
        if (!precisionEl || !usersEl) return;

        const duration = 2500; // 2.5s
        const startTime = performance.now();

        const targets = {
            precision: 94.7,
            users: 112
        };

        const update = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing for smoother feel
            const easeOut = 1 - Math.pow(1 - progress, 3);

            const currPrecision = (targets.precision * easeOut).toFixed(1);
            const currUsers = Math.floor(targets.users * easeOut);

            precisionEl.textContent = `${currPrecision}%`;
            usersEl.textContent = `${currUsers}k+`;

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };
        requestAnimationFrame(update);
    };

    // Trigger stats animation on load
    setTimeout(animateHeroStats, 500);

    // Dynamic HUD Counter for Hero
    const hudProb = document.querySelector('.item-1');
    if (hudProb) {
        setInterval(() => {
            const baseProb = 94.2;
            const variance = (Math.random() * 0.4 - 0.2); // Small flux
            const newProb = (baseProb + variance).toFixed(1);
            hudProb.innerHTML = `<span>PROBABILITY</span> ${newProb}%`;
        }, 3000);
    }

    // Header Blur on Scroll
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(5, 5, 5, 0.95)';
            header.style.padding = '0.8rem 0';
        } else {
            header.style.background = 'rgba(5, 5, 5, 0.8)';
            header.style.padding = '1.2rem 0';
        }
    });

    // FPA Stat Simulation
    const stats = document.querySelectorAll('.fpa-stat span');
    stats.forEach(stat => {
        if (stat.textContent.includes('%')) {
            let count = 0;
            const target = 85;
            const timer = setInterval(() => {
                count++;
                stat.textContent = `${count}%`;
                if (count >= target) clearInterval(timer);
            }, 20);
        }
    });

    // Countdown Timer
    const countdownEl = document.getElementById('countdown');
    if (countdownEl) {
        let time = 3600 * 2; // 2 hours in seconds
        setInterval(() => {
            const h = Math.floor(time / 3600);
            const m = Math.floor((time % 3600) / 60);
            const s = time % 60;
            countdownEl.textContent = `OFERTA ENCERRANDO EM: ${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
            if (time > 0) time--;
        }, 1000);
    }

    // Randomize Multipliers
    const multipliers = document.querySelectorAll('.multiplier');
    multipliers.forEach(m => {
        m.style.left = Math.random() * 90 + '%';
        m.style.top = Math.random() * 90 + '%';
        m.style.animationDelay = Math.random() * 8 + 's';
    });

    // Global Pricing Countdown
    const startGlobalTimer = (duration) => {
        let timer = duration, minutes, seconds;
        const display = document.querySelector('#global-timer');
        if (!display) return;

        const interval = setInterval(() => {
            minutes = parseInt(timer / 60, 10);
            seconds = parseInt(timer % 60, 10);

            minutes = minutes < 10 ? "0" + minutes : minutes;
            seconds = seconds < 10 ? "0" + seconds : seconds;

            display.textContent = minutes + ":" + seconds;

            if (--timer < 0) {
                timer = duration; // Reset for demo
            }
        }, 1000);
    };

    startGlobalTimer(600); // 10 minutes

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(i => i.classList.remove('active'));
            
            // Open clicked
            if (!isActive) {
                item.classList.add('active');
                playClick();
            }
        });
    });

    // Upsell Modal Listeners
    document.getElementById('btn-elite-upsell')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'https://www.zuckpay.com.br/checkout/ia-football-plano-elite';
    });

    document.getElementById('btn-pro-standard')?.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'https://www.zuckpay.com.br/checkout/ia-football-plano-pro';
    });
});

// Interactive App Mockup Logic
function handleLogin() {
    const input = document.getElementById('app-user-input');
    const nameElements = document.querySelectorAll('.dynamic-user-name');
    let userName = input.value.trim() || "Convidado";
    
    nameElements.forEach(el => {
        el.textContent = userName;
    });
    
    nextStep('dashboard');
}

function playClick() {
    const audio = document.getElementById('audio-click');
    if (audio) {
        audio.currentTime = 0;
        audio.play().catch(e => console.log("Audio play blocked"));
    }
}

function playScan(start) {
    const audio = document.getElementById('audio-scan');
    if (!audio) return;
    if (start) {
        audio.currentTime = 0;
        audio.play().catch(e => console.log("Audio play blocked"));
    } else {
        audio.pause();
    }
}

function nextStep(stepId) {
    playClick();
    const screens = document.querySelectorAll('.app-step');
    screens.forEach(s => s.classList.remove('active'));
    const target = document.getElementById(`step-${stepId}`);
    if (target) {
        target.classList.add('active');
    }
}

let selectedMatchName = "";
function selectMatch(el, matchName) {
    playClick();
    const cards = document.querySelectorAll('.match-card');
    cards.forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    selectedMatchName = matchName;
    const btn = document.getElementById('btn-analyze');
    if (btn) btn.classList.remove('disabled');
}

function startAnalysis() {
    playClick();
    playScan(true);
    nextStep('loading');
    const countEl = document.getElementById('scan-count');
    let count = 0;
    const target = 1000284;
    const duration = 1200; // 1.2s
    const startTime = performance.now();

    function updateCount(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const currentCount = Math.floor(progress * target);
        if (countEl) countEl.textContent = currentCount.toLocaleString('pt-BR');

        if (progress < 1) {
            requestAnimationFrame(updateCount);
        } else {
            playScan(false);
            const homeTeam = selectedMatchName.split(' vs ')[0];
            const firstInitial = homeTeam.charAt(0).toUpperCase();

            const matchNameEl = document.getElementById('selected-match-name');
            if (matchNameEl) matchNameEl.textContent = selectedMatchName;

            // Update Dynamic Results
            const winnerEl = document.getElementById('app-winner-name');
            if (winnerEl) winnerEl.textContent = `${homeTeam} (${(50 + Math.random() * 25).toFixed(0)}%)`;

            const favEl = document.getElementById('app-fav-value');
            if (favEl) favEl.textContent = `${firstInitial}-${firstInitial}-E-D`.toUpperCase();

            // Randomize other stats
            document.getElementById('app-yellow-prob').textContent = `${(80 + Math.random() * 15).toFixed(0)}% (CHANCE)`;
            document.getElementById('app-red-prob').textContent = `${(5 + Math.random() * 25).toFixed(0)}% (RISCO)`;
            document.getElementById('app-corners-prob').textContent = `${(70 + Math.random() * 28).toFixed(0)}% (ALTA)`;
            document.getElementById('app-over-prob').textContent = `${(75 + Math.random() * 22).toFixed(0)}%`;
            document.getElementById('app-ht-prob').textContent = `${(55 + Math.random() * 30).toFixed(0)}%`;
            
            const trends = ["MUITO ALTO (+12%)", "ESTÁVEL (+4%)", "CRESCENTE (+8%)"];
            const fouls = ["9.5 (POR JOGO)", "11.2 (POR JOGO)", "13.8 (POR JOGO)"];
            const absences = ["TIME COMPLETO", "1 DESFALQUE (LEVE)", "2 DESFALQUES (GRAVE)"];
            const defense = ["2 JOGOS", "3 JOGOS", "5 JOGOS SEGUIDOS"];
            const shots = [(Math.random() * 4 + 4).toFixed(1), (Math.random() * 3 + 5).toFixed(1), (Math.random() * 5 + 3).toFixed(1)];

            document.getElementById('app-shots-goal').textContent = `${shots[Math.floor(Math.random()*3)]} (MÉDIA)`;
            document.getElementById('app-attack-trend').textContent = trends[Math.floor(Math.random()*3)];
            document.getElementById('app-fouls').textContent = fouls[Math.floor(Math.random()*3)];
            document.getElementById('app-absences').textContent = absences[Math.floor(Math.random()*3)];
            document.getElementById('app-defense').textContent = defense[Math.floor(Math.random()*3)];

            nextStep('result');
            if (window.lucide) lucide.createIcons();
        }
    }
    requestAnimationFrame(updateCount);
}

// Global functions for buttons
function scrollProof(direction) {
    const container = document.getElementById('proofSnapContainer');
    if (!container) return;
    const scrollAmount = container.offsetWidth * 0.8;
    container.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

function openUpsell() {
    const modal = document.getElementById('upsellModal');
    if (modal) {
        modal.classList.add('active');
        if (typeof startModalTimer === 'function') {
            startModalTimer();
        }
    }
}

function closeUpsell() {
    const modal = document.getElementById('upsellModal');
    if (modal) modal.classList.remove('active');
}

// Modal Timer Logic
let modalTimerStarted = false;
function startModalTimer() {
    if (modalTimerStarted) return;
    modalTimerStarted = true;
    let time = 180; // 3 minutes
    const display = document.getElementById('modal-timer');
    if (!display) return;

    const timer = setInterval(() => {
        const m = Math.floor(time / 60);
        const s = time % 60;
        display.textContent = m.toString().padStart(2, '0') + ':' + s.toString().padStart(2, '0');
        if (--time < 0) clearInterval(timer);
    }, 1000);
}

// Redirect and Track
document.getElementById('btn-elite-upsell')?.addEventListener('click', () => {
    // Lead selected Elite (97 Special)
    window.location.href = 'https://zuckpay.com.br/checkout/ia-football-oferta-especial';
});

document.getElementById('btn-skip-pro')?.addEventListener('click', () => {
    // Lead rejected Elite, going to Pro (89)
    window.location.href = 'https://www.zuckpay.com.br/checkout/ia-football-plano-pro';
});

