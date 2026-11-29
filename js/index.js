/* index.html：终端打字机效果 */

(function () {
    var box = document.getElementsByTagName('div')[0];
    var str = box.innerHTML.toString();
    var i = 0;
    box.innerHTML = "";

    setTimeout(function () {
        var se = setInterval(function () {
            i++;
            box.innerHTML = str.slice(0, i) + "|";
            if (i === str.length) {
                clearInterval(se);
                box.innerHTML = str;
            }
        }, 30);
    }, 0);
})();
