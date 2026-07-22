/**
 * Palettab by Claudio & Tim.
 *  - Runs on the new-tab override page; uses standard, unprefixed CSS/DOM APIs.
 */

(() => {

    'use strict';

    let body, reloadButton, reloadSvg;
    let twitterButton, facebookButton;
    let colorSet;
    const cardSets = [];
    let paletteInfo, paletteName, paletteCreator, paletteColors;

    let rotation = 0;

    let cardWidth = 250;
    let cardHeight = 430;

    let flipped = false;
    let reloadEnabled = true;

    /* -------------------------
    /* APP
    /* -------------------------*/

    // Initialize
    function init() {

        cardSets.forEach((card) => {
            card.front.top.addEventListener('click', (event) => barClick(event, card.front.main));
            card.front.top.addEventListener('mouseover', (event) => onMouseOverTop(event, card.front.main));
            card.front.top.addEventListener('mouseout', (event) => onMouseOut(event, card.front.main));

            card.back.top.addEventListener('click', (event) => barClick(event, card.back.main));
            card.back.top.addEventListener('mouseover', (event) => onMouseOverTop(event, card.back.main));
            card.back.top.addEventListener('mouseout', (event) => onMouseOut(event, card.back.main));

            card.front.bottom.addEventListener('mouseover', (event) => onMouseOverBottom(event, card.front.main));
            card.back.bottom.addEventListener('mouseover', (event) => onMouseOverBottom(event, card.back.main));

            card.front.main.addEventListener('mouseout', (event) => onMouseOut(event, card.front.main));
            card.back.main.addEventListener('mouseout', (event) => onMouseOut(event, card.back.main));
        });

        // Bind events
        reloadButton.addEventListener('click', () => reloadClick());
        window.addEventListener('resize', () => onResize());
        assignFonts();
        twitterButton.addEventListener('click', () => twitterClick());
        facebookButton.addEventListener('click', () => facebookClick());

        initializePositions();
        positionReload();

        // Nice, a ton of setTimeouts. Cool Tim, What were you thinking?
        setTimeout(() => {
            // Fade in the themed page background (light or dark build).
            body.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--color-bg').trim();
            assignFirstColorSet();
            loader(colorSet.colors);
        }, 0);

        setTimeout(() => {
            revealCards();
        }, 2000);

        setTimeout(() => {
            if (window.innerHeight > 650) {
                paletteInfo.style.opacity = 1;
            }
        }, 2200);

        setTimeout(() => {
            reloadButton.classList.add('active');
            loader.stop();
        }, 2500);

        setTimeout(() => {
            // Remove main card delays, they won't animate in or out again.
            for (let i = 0; i < 5; i++) {
                cardSets[i].main.style.transitionDelay = '0ms';
                cardSets[i].main.style.transitionDuration = '0ms';
            }

            reloadButton.style.transitionDuration = '0ms';
        }, 3000);
    }

    function onResize() {

        revealCards();
        positionReload();

        // @TODO: Should be media query.
        if (window.innerHeight < 650) {
            paletteInfo.style.opacity = '0';
        } else {
            paletteInfo.style.opacity = '1';
        }
    }

    function positionReload() {

        let modifier = -35;
        if (window.innerHeight < 650) {
            modifier = -25;
        }

        const cardTop = window.innerHeight / 2 - (cardHeight / 2);
        reloadButton.style.top = ((cardTop / 2) + modifier) + 'px';
    }

    // Series of timed animations, to reveal the font cards.
    function revealCards() {

        cardWidth = cardSets[0].front.main.clientWidth;
        cardHeight = cardSets[0].front.main.clientHeight;

        let modifier = -20;
        if (window.innerHeight < 650) {
            modifier = 0;
        }

        const top = Math.floor(window.innerHeight / 2) + modifier;
        const center = Math.floor(window.innerWidth / 2);
        let j = 0;
        for (let i = -2; i < 3; i++) {
            const left = Math.floor(center + (i * (cardWidth + 6)));
            cardSets[j].main.style.transform = `translate3d(${left}px, ${top}px, 0px)`;
            j++;
        }
    }

    function initializePositions() {
        const top = window.innerHeight + (cardHeight / 2);
        const center = Math.floor(window.innerWidth / 2);

        // Start positions
        let j = 0;
        for (let i = -2; i < 3; i++) {
            const left = Math.floor(center + (i * (cardWidth + 6)));
            cardSets[j].main.style.transform = `translate3d(${left}px, ${top}px, 0px)`;
            cardSets[j].main.style.display = 'block';
            j++;
        }

        // @TODO: Move into above loop.
        cardSets[0].main.style.zIndex = 1;
        cardSets[1].main.style.zIndex = 2;
        cardSets[2].main.style.zIndex = 3;
        cardSets[3].main.style.zIndex = 2;
        cardSets[4].main.style.zIndex = 1;

        cardSets[0].main.style.transitionDelay = '300ms';
        cardSets[1].main.style.transitionDelay = '150ms';
        cardSets[2].main.style.transitionDelay = '0ms';
        cardSets[3].main.style.transitionDelay = '150ms';
        cardSets[4].main.style.transitionDelay = '300ms';
    }

    // @TODO: Find a better way that is not constantly adding classes
    function onMouseOverTop(event, element) {
        element.classList.remove('mouse-over-bottom');
        element.classList.add('mouse-over-top');
    }

    function onMouseOverBottom(event, element) {
        element.classList.remove('mouse-over-top');
        element.classList.add('mouse-over-bottom');
    }

    // @TODO: Looks like this is firing a lot, is there a way to stop that?
    function onMouseOut(event, element) {
        element.classList.remove('mouse-over-top');
        element.classList.remove('mouse-over-bottom');
    }

    function reloadClick() {

        if (reloadEnabled === false) {
            return;
        }

        reloadEnabled = false;
        flipped = !flipped;
        rotation -= 180;
        reloadSvg.style.transform = `translateZ(0px) rotateZ(${rotation}deg)`;
        reloadColors();
        assignFonts();
        flipCards();

        // Re enable reload after cards flip.
        // @TODO: Should bind on the animationend function.
        setTimeout(enableReload, 1200);
    }

    function enableReload() {
        reloadEnabled = true;
    }

    function flipCards() {

        const setTo = flipped ? 'card-holster flipped' : 'card-holster';

        for (const card of cardSets) {
            card.main.className = setTo;
        }
    }

    function barClick(event, card) {

        const color = card.getAttribute('data-color');

        copyText(color);
        triggerCopyAnimation(event, color);
        copySuccess(card);
    }

    function copyText(text) {
        navigator.clipboard.writeText(text).catch(() => { /* clipboard unavailable */ });
    }

    function triggerCopyAnimation(event, color) {

        const element = document.createElement('div');
        element.className = 'expander';
        element.style.left = event.clientX + 'px';
        element.style.top = event.clientY + 'px';
        element.style.color = color;
        document.body.appendChild(element);
        element.addEventListener('animationend', () => element.remove(), false);

        // Debounce activating animation
        setTimeout(() => {
            element.classList.add('active');
        }, 1);
    }

    function copySuccess(card) {

        const successBox = card.querySelector('.success-box');
        successBox.classList.add('active');

        setTimeout(() => {
            successBox.classList.add('out');
            successBox.classList.remove('active');
        }, 2000);

        setTimeout(() => {
            successBox.classList.remove('out');
        }, 2400);
    }

    function getColorSet(forceFresh) {
        let index;
        const storedIndex = parseInt(sessionStorage.getItem('lastColorIndex'), 10);

        // We use history.length to determine if the back button was pressed
        // in order to restore the last used color set
        if (history.length > 1 && !isNaN(storedIndex) && !forceFresh) {
            index = storedIndex;
        } else {
            index = Math.floor(Math.random() * colors.length);
        }

        sessionStorage.setItem('lastColorIndex', index);

        return colors[index];
    }

    function reloadColors() {
        colorSet = getColorSet(true);
        assignColors(colorSet);
    }

    // Inefficient way to get a color set that has a small name.
    function assignFirstColorSet() {

        colorSet = getColorSet();
        const maxNameLength = 15;
        while (colorSet.title.length > maxNameLength) {
            colorSet = getColorSet(true);
        }

        assignColors(colorSet);
    }

    // Pick a legible text color for a given swatch so the hex label stays
    // readable on both very light and dark palette colors.
    function textColorFor(color) {
        const c = color.substring(1);    // strip #
        const rgb = parseInt(c, 16);     // convert rrggbb to decimal
        const r = (rgb >> 16) & 0xff;    // extract red
        const g = (rgb >> 8) & 0xff;     // extract green
        const b = (rgb >> 0) & 0xff;     // extract blue

        const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b; // per ITU-R BT.709
        return luma > 216 ? '#212127' : '#fbf7f1';
    }

    function assignColors(set) {

        const swatches = set.colors;

        for (let i = 0; i < cardSets.length; i++) {

            const card = flipped ? cardSets[i].back : cardSets[i].front;

            const hashColor = '#' + swatches[i];
            card.main.setAttribute('data-color', hashColor);
            card.colorWrapper.style.backgroundColor = hashColor;
            card.colorWrapper.style.color = textColorFor(hashColor);
            card.hex.innerHTML = hashColor;
            card.eye.style.fill = hashColor;
        }

        paletteInfo.href = set.url;

        for (let i = 0; i < paletteColors.length; i++) {
            paletteColors[i].style.background = '#' + swatches[i];
        }

        paletteName.innerHTML = set.title;
        paletteCreator.innerHTML = 'by ' + set.userName;
    }

    function assignFonts() {

        const usedFonts = fontLoader.getCurrentFontNames();

        // Balls fonts failed to load!
        if (usedFonts === null) {
            onFontLoadFail();
            return;
        }

        for (let i = 0; i < cardSets.length; i++) {

            const card = flipped ? cardSets[i].back : cardSets[i].front;

            card.top.style.fontFamily = usedFonts[i].name;
            card.fontName.innerHTML = usedFonts[i].name;
            card.fontCreator.innerHTML = 'by ' + usedFonts[i].creator;
            card.bottom.href = 'http://www.google.com/fonts/specimen/' + usedFonts[i].name;
        }
        fontLoader.cacheNextFonts();
    }

    // Function called when the fonts don't load (user is probably offline)
    function onFontLoadFail() {
        console.log('fail!');
    }

    function twitterClick() {

        const width = 600;
        const height = 250;
        const leftPosition = (window.screen.width / 2) - ((width / 2) + 10);
        const topPosition = (window.screen.height / 2) - ((height / 2) + 50);

        const text = 'Palettab, something new with every tab! by @twholman & @claudioguglieri -';
        const url = 'http://palettab.com/';

        const tweetUrl = 'https://twitter.com/intent/tweet?text=' +
            encodeURIComponent(text) + '&url=' + encodeURIComponent(url);
        window.open(tweetUrl, '_blank', `height=250,width=600,modal=yes,alwaysRaised=yes,top=${topPosition},left=${leftPosition}`);
    }

    function facebookClick() {

        const width = 700;
        const height = 330;
        const leftPosition = (window.screen.width / 2) - ((width / 2) + 10);
        const topPosition = (window.screen.height / 2) - ((height / 2) + 50);
        const windowFeatures = `status=no,height=${height},width=${width},resizable=yes,left=${leftPosition},top=${topPosition},screenX=${leftPosition},screenY=${topPosition},toolbar=no,menubar=no,scrollbars=no,location=no,directories=no`;

        const u = 'http://palettab.com/';
        const t = 'Palettab, a chrome extension to bring something new, to the new tab button.';

        window.open('http://www.facebook.com/sharer.php?u=' + encodeURIComponent(u) + '&t=' + encodeURIComponent(t), 'sharer', windowFeatures);
    }

    // Yeah, this is a bit excessive, but eh, nicer I feel than 3 functions that do small things.
    function createCard(baseElement) {

        const card = { main: baseElement, front: {}, back: {} };

        card.wrapper = baseElement.querySelector('.outer-wrapper');

        card.front.main = baseElement.querySelector('.front');
        card.back.main = baseElement.querySelector('.back');

        card.front.colorWrapper = card.front.main.querySelector('.color-wrapper');
        card.back.colorWrapper = card.back.main.querySelector('.color-wrapper');

        card.front.top = card.front.main.querySelector('.top-half');
        card.back.top = card.back.main.querySelector('.top-half');

        card.front.bottom = card.front.main.querySelector('.bottom-half');
        card.back.bottom = card.back.main.querySelector('.bottom-half');

        card.front.sample = card.front.main.querySelector('.font-container');
        card.back.sample = card.back.main.querySelector('.font-container');

        card.front.hex = card.front.main.querySelector('.hex-value');
        card.back.hex = card.back.main.querySelector('.hex-value');

        card.front.fontName = card.front.main.querySelector('.name');
        card.back.fontName = card.back.main.querySelector('.name');

        card.front.fontCreator = card.front.main.querySelector('.creator');
        card.back.fontCreator = card.back.main.querySelector('.creator');

        card.front.eye = card.front.main.querySelector('.eye svg path');
        card.back.eye = card.back.main.querySelector('.eye svg path');

        return card;
    }

    function main() {

        // Caching
        body = document.body;

        // UI
        reloadButton = document.querySelector('.reload');
        reloadSvg = reloadButton.querySelector('svg');

        twitterButton = document.querySelector('.share .twitter');
        facebookButton = document.querySelector('.share .facebook');

        // Cards
        const cardElement = document.querySelector('.card-holster');
        for (let i = 0; i < 4; i++) {
            const newCard = cardElement.cloneNode(true);
            cardElement.parentNode.insertBefore(newCard, cardElement.nextSibling);
        }

        const cardElements = document.querySelectorAll('.card-holster');
        for (let i = 0; i < cardElements.length; i++) {
            const card = createCard(cardElements[i]);
            card.front.main.style.transitionDelay = `${i * 200}ms, 0ms`;
            card.back.main.style.transitionDelay = `${i * 200}ms, 0ms`;
            cardSets.push(card);
        }

        paletteColors = document.querySelectorAll('.sweet-color');
        paletteInfo = document.querySelector('.palette-info');
        paletteName = document.querySelector('.palette-info .name');
        paletteCreator = document.querySelector('.palette-info .creator');

        // Initialize
        init();
    }

    main();

})();
