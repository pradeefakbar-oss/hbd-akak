/* ==========================================
   BARAKALLAH FII UMRIK
   SCRIPT PART 1
========================================== */

const loader = document.getElementById("loader");
const openBtn = document.getElementById("openLetter");

const hero = document.getElementById("hero");
const envelopeSection = document.getElementById("envelopeSection");
const envelope = document.querySelector(".envelope");

const letterSection = document.getElementById("letterSection");

const typingText = document.getElementById("typingText");

/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.opacity = "0";

        loader.style.visibility = "hidden";

    }, 2800);

});

/* ==========================================
   OPEN LETTER
========================================== */

let envelopeOpened = false;
let typingFinished = false;

openBtn.addEventListener("click", () => {

    hero.style.display = "none";

    envelopeSection.style.display = "flex";

    envelopeSection.scrollIntoView({

        behavior: "smooth"

    });

});

/* ==========================================
   ENVELOPE CLICK
========================================== */

envelope.addEventListener("click", () => {

    if (envelopeOpened) return;

    envelopeOpened = true;
    envelope.classList.add("open");

    setTimeout(() => {

        letterSection.style.display = "flex";
        letterSection.classList.add("appear");

        letterSection.scrollIntoView({

            behavior: "smooth"

        });

        startTyping();

    }, 900);

});

/* ==========================================
   LETTER TEXT
========================================== */

const message = `Barakallah Fii Umrik, Akak Tersayaaangggg. 🥳🎉

Hari ini adalah hari yang istimewa karena Allah telah ngasi kau kesempatan untuk bertambah umor. Semoge di setiap langkah kau selalu dipenuhi kebahagiaan, kesehatan, keberkahan, dan kemudahan dalam segala urusan.

Makaseh banyaaa karne selama ini dah menjadi kakak yang selalu memberikan perhatian, nasihat, dan kasih sayang (kayak e la 🤭). Maaf kalo selama ini aku mase sering buat kau kesal atau mengecewakan.

Aku berdoe semoge Allah SWT senantiasa melimpahkan rahmat-Nye ke kau, mengabulkan setiap doe yang kau panjatkan beserta semua harapan terbaik kau, memberikan rezeki yang halal dan berlimpah, menjaga kesehatan kau, memudahkan setiap langkah kau, same menjadikan kau pribadi yang semakin sukses dan bermanfaat bagi banyak orang.

بارك الله في عمرك،
ورزقك الصحة والعافية،
وحقق لك كل أمنياتك،
وجعل أيامك كلها خيرًا وسعادة.

Artinya:

"Semoga Allah memberkahi usiamu, menganugerahkan kesehatan dan keselamatan kepadamu, mengabulkan segala cita-citamu, serta menjadikan seluruh harimu penuh kebaikan dan kebahagiaan."

Selamat bertambah usia, akaaaak.

Semoge semua impian kau tercapai.

Semoge Allah selalu menjaga kau di mana pun kau berada.

Aamiin Ya Rabbal 'Alamin.

🤍

Dengan penuh kaseh,

Adekmu`;

let index = 0;

/* ==========================================
   TYPING
========================================== */

function startTyping(){

    if (!typingText) return;

    typingText.innerHTML = "";
    typingFinished = false;
    index = 0;

    type();

}

function type(){

    if(index < message.length){

        typingText.innerHTML += message.charAt(index);

        index++;

        setTimeout(type,28);

    }else{

        typingFinished = true;
        setTimeout(showDoa, 800);

    }

}

/* ==========================================
   SHOW DOA
========================================== */

function showDoa(){

    const duaSectionEl = document.getElementById("duaSection");

    if (!duaSectionEl) return;

    duaSectionEl.style.display = "flex";
    duaSectionEl.classList.add("appear");

    duaSectionEl.scrollIntoView({

        behavior:"smooth",
        block:"start"

    });

    setTimeout(showEnding, 2200);

}

function showEnding(){

    const endingEl = document.getElementById("ending");

    if (!endingEl) return;

    endingEl.style.display = "flex";
    endingEl.classList.add("appear");

    endingEl.scrollIntoView({

        behavior:"smooth",
        block:"start"

    });

    burstConfetti();

}
/* ==========================================
   FLOATING HEARTS
========================================== */

const heartContainer = document.getElementById("hearts");

function createHeart() {

    if (!heartContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";

    const icons = ["❤","🤍","💖","💕"];

    heart.innerHTML = icons[Math.floor(Math.random()*icons.length)];

    heart.style.left = Math.random()*100 + "%";

    heart.style.fontSize = (16 + Math.random()*20) + "px";

    heart.style.animationDuration = (6 + Math.random()*5) + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 11000);

}

setInterval(createHeart, 700);

/* ==========================================
   SCROLL REVEAL
========================================== */

const revealElements = document.querySelectorAll(

".hero-box,.letter,.dua-card,.ending-card"

);

const revealObserver = new IntersectionObserver(

(entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("appear");

        }

    });

},

{

    threshold:0.2

}

);

revealElements.forEach(el=>{

    revealObserver.observe(el);

});

/* ==========================================
   SHOOTING STAR
========================================== */

function createStar(){

    const star=document.createElement("div");

    star.className="shooting-star";

    star.style.top=Math.random()*40+"%";

    star.style.left="-250px";

    document.body.appendChild(star);

    setTimeout(()=>{

        star.remove();

    },6000);

}

setInterval(createStar,5000);

/* ==========================================
   BUTTON EFFECT
========================================== */

if(openBtn){

openBtn.addEventListener("mouseenter",()=>{

openBtn.style.transform="scale(1.05)";

});

openBtn.addEventListener("mouseleave",()=>{

openBtn.style.transform="scale(1)";

});

}

/* ==========================================
   CONFETTI
========================================== */

const confettiCanvas = document.getElementById("confetti");
let confettiCtx = null;
let confettiPieces = [];

function setupConfetti(){

    if (!confettiCanvas) return;

    const dpr = window.devicePixelRatio || 1;

    confettiCanvas.width = window.innerWidth * dpr;
    confettiCanvas.height = window.innerHeight * dpr;

    confettiCtx = confettiCanvas.getContext("2d");
    confettiCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

function burstConfetti(){

    if (!confettiCanvas || !confettiCtx) return;

    confettiPieces = [];

    const colors = ["#ffd166", "#ff6b6b", "#4ecdc4", "#ffffff", "#7ec8e3"];

    for (let i = 0; i < 120; i++) {

        confettiPieces.push({

            x: window.innerWidth / 2,
            y: window.innerHeight * 0.2,
            size: Math.random() * 8 + 4,
            color: colors[Math.floor(Math.random() * colors.length)],
            speedX: (Math.random() - 0.5) * 10,
            speedY: Math.random() * 4 + 2,
            rotation: Math.random() * 360,
            rotationSpeed: (Math.random() - 0.5) * 12,
            opacity: 1

        });

    }

    const animate = () => {

        confettiCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        confettiPieces.forEach((piece, index) => {

            piece.x += piece.speedX;
            piece.y += piece.speedY;
            piece.speedY += 0.08;
            piece.rotation += piece.rotationSpeed;
            piece.opacity -= 0.008;

            if (piece.opacity <= 0) {
                confettiPieces.splice(index, 1);
            }

            confettiCtx.save();
            confettiCtx.globalAlpha = piece.opacity;
            confettiCtx.translate(piece.x, piece.y);
            confettiCtx.rotate(piece.rotation * Math.PI / 180);
            confettiCtx.fillStyle = piece.color;
            confettiCtx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size / 2);
            confettiCtx.restore();

        });

        if (confettiPieces.length > 0) {
            requestAnimationFrame(animate);
        }

    };

    animate();

}

window.addEventListener("resize", setupConfetti);
window.addEventListener("load", setupConfetti);

/* ==========================================
   AUTO SCROLL LETTER
========================================== */

function smoothToLetter(){

    if(letterSection){

        letterSection.scrollIntoView({

            behavior:"smooth",

            block:"start"

        });

    }

}
