/*!
 * Palettab site!
 *
 * MIT licensed
 * Copyright (C) 2013 Tim Holman, http://tholman.com
 */

(() => {
    'use strict';

    const palettes = [
        ['#F9FFA2', '#AAFD6D', '#00E2C5', '#00A7A8', '#312633'],
        ['#E01B1E', '#FFECA9', '#A4E798', '#009678', '#1C2030'],
        ['#FFF1BA', '#FFC6AB', '#E02856', '#84294E', '#3B0A2E'],
        ['#511F19', '#612D23', '#00C8D7', '#51E9FF', '#FFF7E9'],
        ['#DCEDE6', '#81CDA3', '#00A7A4', '#045B6E', '#2D2D29']
    ];

    const cards = [...document.querySelectorAll('.card-holster')];
    const colors = [...document.querySelectorAll('.colors .color')];

    let currentSet = 0;
    let lastCard = cards.length - 1;

    // Advance the stacked cards: the current one rises, the previous drops.
    function cycleCards() {
        cards[lastCard].className = 'card-holster lower';
        cards[currentSet].className = 'card-holster active higher';

        lastCard = currentSet;
        currentSet = (currentSet + 1) % cards.length;

        cards[currentSet].className = 'card-holster active';
    }

    function cycleColors() {
        palettes[currentSet].forEach((color, i) => {
            colors[i].style.backgroundColor = color;
        });
    }

    cards[0].className = 'card-holster active';
    setInterval(() => {
        cycleCards();
        cycleColors();
    }, 3000);

    console.log("Hey friend, kapow here we are in the console! ~ If you're interested, you can check out the source on github: https://github.com/tholman/palettab");
})();
