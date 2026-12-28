document.addEventListener("DOMContentLoaded", () => {
    const canvas = document.getElementById("ascii-portrait");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const imgSrc = canvas.dataset.src;

    const CELL_SIZE = 6; // Lower = more detail (5-7 is ideal)
    const CHARS = "0123456789";
    let particles = [];
    let animationId = null;

    // Color mode: false = grayscale (matches reel), true = orange accent
    let orangeAccent = false;

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imgSrc;

    img.onload = () => {
        initParticles(img);
    };

    img.onerror = () => {
        // Fallback if CORS or network blocks canvas pixel reading
        canvas.style.display = "none";
        const fallback = document.createElement("img");
        fallback.src = imgSrc;
        fallback.alt = "Portrait of Alwin Dison R";
        fallback.style.width = "100%";
        fallback.style.display = "block";
        canvas.parentElement.appendChild(fallback);
    };

    // Click the portrait to replay the scatter-to-face animation
    canvas.style.cursor = "pointer";
    canvas.title = "Click to replay / Right-click to toggle theme";
    canvas.addEventListener("click", () => {
        particles.forEach((p) => {
            p.x = Math.random() * canvas.width;
            p.y = Math.random() * canvas.height;
        });
    });

    // Optional: Right-click portrait to toggle Grayscale <-> Orange (#FF8A00)
    canvas.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        orangeAccent = !orangeAccent;
    });

    function initParticles(image) {
        const maxWidth = 480;
        const scale = Math.min(1, maxWidth / image.width);
        const w = Math.floor(image.width * scale);
        const h = Math.floor(image.height * scale);

        canvas.width = w;
        canvas.height = h;

        const offCanvas = document.createElement("canvas");
        offCanvas.width = w;
        offCanvas.height = h;
        const offCtx = offCanvas.getContext("2d");
        offCtx.drawImage(image, 0, 0, w, h);

        const data = offCtx.getImageData(0, 0, w, h).data;
        particles = [];

        for (let y = 0; y < h; y += CELL_SIZE) {
            for (let x = 0; x < w; x += CELL_SIZE) {
                const i = (y * w + x) * 4;
                const r = data[i];
                const g = data[i + 1];
                const b = data[i + 2];
                const a = data[i + 3];

                if (a < 30) continue; // Skip transparent PNG background

                const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

                if (brightness > 0.06) {
                    particles.push({
                        targetX: x,
                        targetY: y,
                        x: Math.random() * w,
                        y: Math.random() * h,
                        brightness,
                        char: CHARS[Math.floor(Math.random() * CHARS.length)],
                        speed: 0.04 + Math.random() * 0.05
                    });
                }
            }
        }

        if (animationId) cancelAnimationFrame(animationId);
        animate();
    }

    function animate() {
        // Match your midnight black theme (#05070D)
        ctx.fillStyle = "#05070D";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.font = `bold ${CELL_SIZE + 1}px "JetBrains Mono", monospace`;
        ctx.textBaseline = "top";

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];

            // Smooth resolve from digital noise to face
            p.x += (p.targetX - p.x) * p.speed;
            p.y += (p.targetY - p.y) * p.speed;

            // Shimmering number flicker
            if (Math.random() < 0.05) {
                p.char = CHARS[Math.floor(Math.random() * CHARS.length)];
            }

            if (orangeAccent) {
                const alpha = Math.min(1, p.brightness * 1.2);
                ctx.fillStyle = `rgba(255, 138, 0, ${alpha})`;
            } else {
                const shade = Math.min(255, Math.floor(p.brightness * 260));
                ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
            }

            ctx.fillText(p.char, p.x, p.y);
        }

        animationId = requestAnimationFrame(animate);
    }
});
