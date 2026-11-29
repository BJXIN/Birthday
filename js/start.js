// start.html 专用脚本
var music = document.getElementById('bgMusic');
var musicBtn = document.getElementById('musicBtn');
var isPlaying = true;

// 预加载音乐
music.load();

// DOM 加载完成后立即尝试播放
document.addEventListener('DOMContentLoaded', function() {
	music.play().then(function() {
		console.log('音乐开始播放');
	}).catch(function(e) {
		console.log('等待用户交互后播放');
	});
});

function toggleMusic() {
	if (isPlaying) {
		music.pause();
		musicBtn.innerHTML = '▶️';
		isPlaying = false;
	} else {
		music.play();
		musicBtn.innerHTML = '⏸️';
		isPlaying = true;
	}
}

function setVolume(value) {
	music.volume = value;
}

document.body.addEventListener('click', function() {
	if (!isPlaying) {
		music.play();
		musicBtn.innerHTML = '⏸️';
		isPlaying = true;
	}
}, { once: true });

// 绑定按钮与音量滑条（原先用 onclick / onchange 内联属性）
var volumeSlider = document.getElementById('volumeSlider');
if (musicBtn) {
	musicBtn.addEventListener('click', toggleMusic);
}
if (volumeSlider) {
	volumeSlider.addEventListener('input', function () { setVolume(this.value); });
}
