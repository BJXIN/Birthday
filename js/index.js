// index.html 专用脚本
var music = document.getElementById('bgMusic');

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

function goToMain() {
	var name = document.getElementById('nameInput').value || 'BJ_Xin';
	var age = document.getElementById('ageInput').value || '24';
	var wish = document.getElementById('wishInput').value || '';
	
	localStorage.setItem('userName', name);
	localStorage.setItem('userAge', age);
	localStorage.setItem('userWish', wish);
	localStorage.setItem('currentYear', new Date().getFullYear());
	
	music.play().then(function() {
		console.log('音乐开始播放');
	}).catch(function(e) {
		console.log('播放失败');
	});
	
	setTimeout(function() {
		window.location.href = './html/start.html';
	}, 500);
}

window.onload = function() {
	createStars();
};

// 绑定开始按钮（原先用 onclick 内联属性）
var startBtn = document.getElementById('startBtn');
if (startBtn) {
	startBtn.addEventListener('click', goToMain);
}
