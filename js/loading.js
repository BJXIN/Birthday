// loading.html 专用脚本
var userName = localStorage.getItem('userName') || 'BJ_Xin';
var userAge = localStorage.getItem('userAge') || '24';
var currentYear = new Date().getFullYear();

var div = document.getElementsByTagName('div')[0];
var html = div.innerHTML;

html = html.replace(/2026\.n/g, currentYear + '.n');
// 先处理带单位的写法（"24 岁"），再处理裸引号和版本号里的 24
html = html.replace(/"24\s*岁"/g, '"' + userAge + ' 岁"');
html = html.replace(/"24"/g, '"' + userAge + '"');
html = html.replace(/24\.s/g, userAge + '.s');
html = html.replace(/\[root@BJ_Xin~\]#/g, '[root@' + userName + '~]#');

div.innerHTML = html;

var str = div.innerHTML.toString();
var i = 0;
div.innerHTML = "";

setTimeout(function() {
	var se = setInterval(function() {
		i++;
		div.innerHTML = str.slice(0, i) + "|";
		if (i == str.length) {
			clearInterval(se);
			div.innerHTML = str;
			setTimeout(function() {
				window.location.href = './wish.html';
			}, 1000);
		}
	}, 30);
}, 1000);
