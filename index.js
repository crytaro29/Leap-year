const starsContainer = document.getElementById('stars');
const colors = [

    'rgba(147, 51, 234, 0.3)', // violet
    'rgba(236, 72, 153, 0.3)', // rose
    'rgba(59, 130, 246, 0.3)', // bleu
    'rgba(168, 85, 247, 0.3)'  // violet clair
    ];

for (let i = 0; i < 8; i++) {
    const cloud = document.createElement('div');
    cloud.className = 'nebula-cloud';
    cloud.style.width = (Math.random() * 300 + 200) + 'px';
    cloud.style.height = (Math.random() * 300 + 200) + 'px';
    cloud.style.left = Math.random() * 100 + '%';
    cloud.style.top = Math.random() * 100 + '%';
    cloud.style.background = colors[Math.floor(Math.random() * colors.length)];
    cloud.style.animationDelay = Math.random() * 10 + 's';
    cloud.style.animationDuration = (Math.random() * 20 + 20) + 's';
    starsContainer.appendChild(cloud);
    }

    const starColors = ['white', '#a78bfa', '#ec4899', '#60a5fa', '#fbbf24'];
    for (let i = 0; i < 300; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    if (Math.random() > 0.7) {
        star.classList.add('colored');
        star.style.color = starColors[Math.floor(Math.random() * starColors.length)];
        star.style.background = star.style.color;
    }
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
        }
    for (let i = 0; i < 5; i++) {
        const shootingStar = document.createElement('div');
        shootingStar.className = 'shooting-star';
        shootingStar.style.left = Math.random() * 100 + '%';
        shootingStar.style.top = Math.random() * 50 + '%';
        shootingStar.style.animationDelay = Math.random() * 5 + 's';
        shootingStar.style.animationDuration = (Math.random() * 2 + 2) + 's';
        starsContainer.appendChild(shootingStar);
        }
    function checkLeapYear() {
        const yearInput = document.getElementById('yearInput');
        const result = document.getElementById('result');
        const year = parseInt(yearInput.value);

    if (!year || year < 1) {
        result.textContent = '⚠️ Veuillez entrer une année valide';
        result.className = 'not-leap-year show';
        return;
            }
    let isLeap = false;
        if (year % 4 === 0) {
        if (year % 100 === 0) {
        if (year % 400 === 0) {
            isLeap = true;
                    }
            } else {
            isLeap = true;
                }
            }

    if (isLeap) {
        result.textContent = `🎉 ${year} est une année bissextile !`;
        result.className = 'leap-year show';
    } 
    else {
        result.textContent = `📅 ${year} n'est pas une année bissextile.`;
        result.className = 'not-leap-year show';
            }
        }
    document.getElementById('yearInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkLeapYear();
        }
        });