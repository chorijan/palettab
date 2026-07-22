// Snake-like color loader shown while the cards are being prepared.
// Callable as loader(colors) to start; loader.stop() to hide it.
const loader = (() => {

    'use strict';
    let palette, loaderEl, squares, interval;

    function start() {
        interval = setInterval(iterateColors, 50);
    }

    function iterateColors() {
        for (let i = 0; i < palette.length; i++) {
            squares[i].style.backgroundColor = '#' + palette[i];
        }

        // Move last item in array to first
        palette.splice(0, 0, palette.splice(palette.length - 1, 1)[0]);
    }

    function stop() {
        clearInterval(interval);
        loaderEl.style.display = 'none';
    }

    function main(colors) {

        // There is always 5 colors.
        palette = [
            colors[0],
            colors[1],
            colors[2],
            colors[3],
            colors[4],
            colors[3],
            colors[2],
            colors[1],
            colors[0]
        ];

        // Caching
        loaderEl = document.querySelector('.loader');
        const squareElements = document.querySelectorAll('.loader .square');

        // Arranged square elements so they look snake like!
        squares = [
            squareElements[0],
            squareElements[1],
            squareElements[2],
            squareElements[5],
            squareElements[8],
            squareElements[7],
            squareElements[6],
            squareElements[3],
            squareElements[4]
        ];

        // Initialize
        start();
    }

    main.stop = stop;
    return main;

})();
