
/* =========================================
   1. DIGITAL PARTICLE BACKGROUND
========================================= */

const canvas = document.getElementById("network-bg");
const ctx = canvas.getContext("2d");

let particles = [];
let animationId;

let mouse = {
    x: null,
    y: null,
    radius: 160
};

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    particles = [];

    const particleCount = Math.min(
        130,
        Math.floor((canvas.width * canvas.height) / 8500)
    );

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,

            vx: (Math.random() - 0.5) * 0.6,
            vy: (Math.random() - 0.5) * 0.6,

            size: Math.random() * 2 + 0.7,

            glow: Math.random() * 12 + 5,

            pulse: Math.random() * Math.PI * 2
        });
    }
}

/* Mouse tracking */

window.addEventListener("mousemove", (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
});

window.addEventListener("mouseout", (event) => {
    if (!event.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }
});

/* =========================================
   2. DRAW PARTICLES
========================================= */

function drawParticles() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const time = Date.now() * 0.002;

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.pulse += 0.025;

        // Bounce at screen edges
        if (particle.x < 0 || particle.x > canvas.width) {
            particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > canvas.height) {
            particle.vy *= -1;
        }

        // Mouse interaction
        if (mouse.x !== null && mouse.y !== null) {

            const dx = particle.x - mouse.x;
            const dy = particle.y - mouse.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius && distance > 0) {

                const force = (mouse.radius - distance) / mouse.radius;

                particle.x += (dx / distance) * force * 1.5;
                particle.y += (dy / distance) * force * 1.5;
            }
        }

        // Glowing green particle
        const pulseSize =
            particle.size + Math.sin(particle.pulse) * 0.5;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            pulseSize,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "rgba(180, 230, 135, 0.9)";

        ctx.shadowBlur = particle.glow;
        ctx.shadowColor = "#8bdc65";

        ctx.fill();

        ctx.shadowBlur = 0;

        // Connect nearby particles
        for (let j = index + 1; j < particles.length; j++) {

            const other = particles[j];

            const dx = particle.x - other.x;
            const dy = particle.y - other.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {

                const opacity = 0.32 * (1 - distance / 150);

                ctx.beginPath();

                ctx.moveTo(particle.x, particle.y);

                ctx.lineTo(other.x, other.y);

                ctx.strokeStyle =
                    `rgba(151, 211, 120, ${opacity})`;

                ctx.lineWidth = 0.8;

                ctx.stroke();
            }
        }
    });

    // Moving data signals
    particles.forEach((particle, index) => {

        if (index % 7 === 0) {

            const signalX =
                particle.x + Math.sin(time + index) * 7;

            const signalY =
                particle.y + Math.cos(time + index) * 7;

            ctx.beginPath();

            ctx.arc(signalX, signalY, 2, 0, Math.PI * 2);

            ctx.fillStyle = "#d6f6a7";

            ctx.shadowBlur = 15;
            ctx.shadowColor = "#a8ed79";

            ctx.fill();

            ctx.shadowBlur = 0;
        }
    });
}

/* =========================================
   3. ANIMATION LOOP
========================================= */

function animate() {

    drawParticles();

    animationId = requestAnimationFrame(animate);
}

resizeCanvas();
animate();

/* Responsive canvas */

window.addEventListener("resize", () => {

    cancelAnimationFrame(animationId);

    resizeCanvas();

    animate();
});

/* =========================================
   4. MOBILE NAVIGATION
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("open");

    });

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

        });

    });
}

/* =========================================
   5. CONSOLE MESSAGE
========================================= */

console.log(
    "%c Welcome to Trusha's Portfolio ",
    "background:#294631;color:#c4e69b;padding:10px;font-size:16px;"
);

console.log("Digital network initialized successfully.");
