// wish.html 专用脚本

// 禁用右键、拖拽和文字选择
document.addEventListener('DOMContentLoaded', function() {
	document.body.ondragstart = function() {
		window.event.returnValue = false;
	};
	document.body.oncontextmenu = function() {
		window.event.returnValue = false;
	};
	document.body.onselectstart = function() {
		event.returnValue = false;
	};
});

function letters(id) {
	var el = document.getElementById(id),
	letters = el.innerHTML.split(''),
	heading = '';
	for (var i = 0, n = letters.length, letter; i < n; i++) {
		letter = letters[i];
		heading += letter.trim() ? '<span class="letter-' + i + '">' + letter + '</span>' : '&nbsp;';
	}
	el.innerHTML = heading;
	setTimeout(function() {
		el.className = 'transition-in';
	}, (Math.random() * 500) + 500);
}

function createStars() {
	for (var i = 0; i < 100; i++) {
		var star = document.createElement('div');
		star.className = 'star';
		star.style.left = Math.random() * window.innerWidth + 'px';
		star.style.top = Math.random() * window.innerHeight + 'px';
		var size = Math.random() * 3 + 2;
		star.style.width = size + 'px';
		star.style.height = size + 'px';
		star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
		star.style.setProperty('--delay', (Math.random() * 5) + 's');
		document.body.appendChild(star);
	}
}

// 礼包效果
let gifts = [];
const giftEmojis = ['🎁', '🎀', '🎈', '🎉', '✨', '💝', '🌟', '🎊', '🍬', '🍰'];

class Gift {
	constructor() {
		this.x = Math.random() * fireworksCanvas.width;
		this.y = -50;
		this.speed = Math.random() * 3 + 2;
		this.emoji = giftEmojis[Math.floor(Math.random() * giftEmojis.length)];
		this.size = Math.random() * 20 + 30;
		this.rotation = Math.random() * 360;
		this.rotationSpeed = (Math.random() - 0.5) * 0.05;
		this.swing = Math.random() * 2;
		this.swingSpeed = Math.random() * 0.05;
		this.swingOffset = Math.random() * Math.PI * 2;
	}
	
	update(time) {
		this.y += this.speed;
		this.rotation += this.rotationSpeed;
		this.x += Math.sin(time * this.swingSpeed + this.swingOffset) * this.swing;
	}
	
	draw() {
		ctx.save();
		ctx.translate(this.x, this.y);
		ctx.rotate(this.rotation);
		ctx.font = `${this.size}px Arial`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';
		ctx.fillText(this.emoji, 0, 0);
		ctx.restore();
	}
}

function createGift() {
	gifts.push(new Gift());
}

// 批量掉落礼包，每 0.8-1.5 秒掉落一批，每批 1-3 个
setInterval(() => {
	const count = Math.floor(Math.random() * 3) + 1;
	for (let i = 0; i < count; i++) {
		setTimeout(() => {
			createGift();
		}, i * 300);
	}
}, 800 + Math.random() * 700);

// 烟花效果
let fireworksCanvas = document.getElementById('fireworksCanvas');
let ctx = fireworksCanvas.getContext('2d');
let fireworks = [];
let particles = [];

function resizeCanvas() {
	fireworksCanvas.width = window.innerWidth;
	fireworksCanvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Firework {
	constructor(x, y, targetY) {
		this.x = x;
		this.y = y;
		this.targetY = targetY;
		this.speed = 3 + Math.random() * 2;
		this.radius = 2;
		this.hue = Math.random() * 360;
		this.exploded = false;
	}
	
	update() {
		this.y -= this.speed;
		if (this.y <= this.targetY) {
			this.exploded = true;
			createParticles(this.x, this.y, this.hue);
		}
	}
	
	draw() {
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
		ctx.fillStyle = `hsl(${this.hue}, 100%, 50%)`;
		ctx.fill();
	}
}

class Particle {
	constructor(x, y, hue) {
		this.x = x;
		this.y = y;
		this.hue = hue;
		this.speed = Math.random() * 5 + 2;
		this.angle = Math.random() * Math.PI * 2;
		this.radius = Math.random() * 2 + 1;
		this.alpha = 1;
		this.decay = Math.random() * 0.015 + 0.01;
		this.gravity = 0.05;
		this.velocityX = Math.cos(this.angle) * this.speed;
		this.velocityY = Math.sin(this.angle) * this.speed;
	}
	
	update() {
		this.velocityY += this.gravity;
		this.x += this.velocityX;
		this.y += this.velocityY;
		this.alpha -= this.decay;
	}
	
	draw() {
		ctx.save();
		ctx.globalAlpha = this.alpha;
		ctx.beginPath();
		ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
		ctx.fillStyle = `hsla(${this.hue}, 100%, 50%, ${this.alpha})`;
		ctx.fill();
		ctx.restore();
	}
}

function createParticles(x, y, hue) {
	const particleCount = 80 + Math.random() * 40;
	for (let i = 0; i < particleCount; i++) {
		particles.push(new Particle(x, y, hue));
	}
}

function launchFirework() {
	const x = Math.random() * fireworksCanvas.width;
	const y = fireworksCanvas.height;
	const targetY = Math.random() * (fireworksCanvas.height * 0.4) + fireworksCanvas.height * 0.1;
	fireworks.push(new Firework(x, y, targetY));
}

function animate() {
	ctx.fillStyle = 'rgba(8, 5, 16, 0.2)';
	ctx.fillRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
	
	// 更新和绘制烟花
	for (let i = fireworks.length - 1; i >= 0; i--) {
		fireworks[i].update();
		fireworks[i].draw();
		if (fireworks[i].exploded) {
			fireworks.splice(i, 1);
		}
	}
	
	// 更新和绘制粒子
	for (let i = particles.length - 1; i >= 0; i--) {
		particles[i].update();
		particles[i].draw();
		if (particles[i].alpha <= 0) {
			particles.splice(i, 1);
		}
	}
	
	// 更新和绘制礼包
	const time = Date.now();
	for (let i = gifts.length - 1; i >= 0; i--) {
		gifts[i].update(time);
		gifts[i].draw();
		// 移除超出屏幕的礼包
		if (gifts[i].y > fireworksCanvas.height + 50) {
			gifts.splice(i, 1);
		}
	}
	
	requestAnimationFrame(animate);
}

// 随机发射烟花，每 0.5-0.8 秒一个
setInterval(launchFirework, 500 + Math.random() * 300);

// 启动动画
animate();

window.onload = function() {
	var wish = localStorage.getItem('userWish');
	if (wish && wish.trim() !== '') {
		document.getElementById('h1').innerHTML = wish;
	}
	
	letters('h1');
	letters('h2');
	createStars();
};
