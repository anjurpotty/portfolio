// Get Canvas and Context
const canvas = document.getElementById('moleculeCanvas');
const ctx = canvas.getContext('2d');

// Initialize size
let width = window.innerWidth;
let height = window.innerHeight;
canvas.width = width;
canvas.height = height;

// Handle Window Resize (Prevents stretching bugs)
window.addEventListener('resize', () => {
	width = window.innerWidth;
	height = window.innerHeight;
	canvas.width = width;
	canvas.height = height;
	initParticles(); // Re-initialize particles on resize
});

// Particle Settings
const particleCount = Math.min(80, (width * height) / 10000); // Reduce count on mobile for performance
const connectDistance = 120;
const particles = [];

// Particle Class
class Particle {
	constructor() {
		this.x = Math.random() * width;
		this.y = Math.random() * height;
		this.vx = (Math.random() - 0.5) * 0.5; // Velocity X
		this.vy = (Math.random() - 0.5) * 0.5; // Velocity Y
		this.size = Math.random() * 2 + 1;
	}

	update() {
		this.x += this.vx;
		this.y += this.vy;

		// Bounce off edges
		if (this.x < 0 || this.x > width) this.vx *= -1;
		if (this.y < 0 || this.y > height) this.vy *= -1;
	}

	draw() {
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
		ctx.fillStyle = '#00f3ff'; // Neon Cyan Dots
		ctx.fill();
	}
}

// Initialize
function initParticles() {
	particles.length = 0;
	for (let i = 0; i < particleCount; i++) {
		particles.push(new Particle());
	}
}

// Animation Loop
function animate() {
	ctx.clearRect(0, 0, width, height);
	
	// Draw and Update Particles
	particles.forEach((p, index) => {
		p.update();
		p.draw();

		// Draw Connections (Bonds)
		for (let j = index + 1; j < particles.length; j++) {
			const p2 = particles[j];
			const dx = p.x - p2.x;
			const dy = p.y - p2.y;
			const dist = Math.sqrt(dx * dx + dy * dy);

			if (dist < connectDistance) {
				ctx.beginPath();
				ctx.strokeStyle = `rgba(0, 243, 255, ${1 - dist / connectDistance})`; // Fade out line
				ctx.lineWidth = 0.5;
				ctx.moveTo(p.x, p.y);
				ctx.lineTo(p2.x, p2.y);
				ctx.stroke();
			}
		}
	});

	requestAnimationFrame(animate);
}

// Start
initParticles();
animate();

// --- Optional: Mobile Menu Toggle Logic ---
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if(hamburger) {
	hamburger.addEventListener('click', () => {
		const isFlex = navLinks.style.display === 'flex';
		navLinks.style.display = isFlex ? 'none' : 'flex';
		if (!isFlex) {
			navLinks.style.flexDirection = 'column';
			navLinks.style.position = 'absolute';
			navLinks.style.top = '70px';
			navLinks.style.right = '0';
			navLinks.style.background = 'rgba(10, 15, 24, 0.95)';
			navLinks.style.width = '100%';
			navLinks.style.padding = '20px';
		}
	});
}