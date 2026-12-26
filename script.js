
// Get our HTML elements

const celebrateBtn = document.getElementById("celebrateBtn");
const newYearPopup = document.getElementById("newYearPopup");
const closeBtn = document.getElementById("closeBtn");

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");


// Prepare the fireworks canvas

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// Fireworks particles

let particles = [];
let animationId;


// Create a firework explosion

function createFirework(x, y) {

    const colors = [
        "#FFD700",
        "#FFF0A6",
        "#DAA520",
        "#FFFFFF",
        "#F5D88A"
    ];

    for (let i = 0; i < 65; i++) {

        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 2;

        particles.push({

            x: x,
            y: y,

            velocityX: Math.cos(angle) * speed,
            velocityY: Math.sin(angle) * speed,

            size: Math.random() * 3 + 1,

            color: colors[
                Math.floor(Math.random() * colors.length)
            ],

            life: 100

        });

    }

}


// Animate the fireworks

function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {

        particle.x += particle.velocityX;
        particle.y += particle.velocityY;

        particle.velocityY += 0.04;

        particle.life -= 1;

        ctx.globalAlpha = particle.life / 100;

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (particle.life <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;

    animationId = requestAnimationFrame(animateFireworks);

}


// Start the celebration

function startCelebration() {

    particles = [];

    animateFireworks();

    // Create random fireworks

    const fireworkInterval = setInterval(() => {

        if (newYearPopup.style.display === "none") {
            clearInterval(fireworkInterval);
            return;
        }

    createFirework(
    Math.random() * (canvas.width * 0.8) + canvas.width * 0.1,
    Math.random() * (canvas.height * 0.65) + canvas.height * 0.1
     );

    }, 450);

}


// Open popup

celebrateBtn.addEventListener("click", function() {

    newYearPopup.style.display = "flex";

    startCelebration();

});


// Close popup


closeBtn.addEventListener("click", function() {

    const glasses = document.getElementById("clinkGlasses");

    // Animate the glasses
    glasses.classList.remove("clinking");

    void glasses.offsetWidth;

    glasses.classList.add("clinking");

    // Trigger a fireworks finale
   // Big random fireworks finale

for (let i = 0; i < 12; i++) {

    setTimeout(() => {

        createFirework(
            Math.random() * canvas.width,
            Math.random() * (canvas.height * 0.7)
        );

    }, i * 180);

}

    // Change the button text
    closeBtn.textContent = "Cheers to 2027! ✨";

});
