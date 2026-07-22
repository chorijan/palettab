// Picks 5 random Google fonts per screen and loads them via the bundled
// WebFont loader. getCurrentFontNames() returns the current set (or null if
// they failed to load); cacheNextFonts() rolls a fresh set and loads it.
const fontLoader = ((fonts) => {

    'use strict';
    const fontSetCount = 5; // 5 cards per screen.
    const setText = 'AaBbCcg';
    let nextFonts = [];

    function saveNextFontNames() {
        nextFonts = [];
        for (let i = 0; i < fontSetCount; i++) {
            nextFonts.push(fonts[Math.floor(Math.random() * fonts.length)]);
        }
    }

    function getCurrentFontNames() {
        return nextFonts;
    }

    function loadFonts() {
        WebFont.load({
            google: {
                families: nextFonts.map((font) => font.name),
                text: setText
            },
            fontinactive: loadFail,
            inactive: loadFail
        });
    }

    // Next fonts will be set to null if they fail to load.
    function loadFail() {
        nextFonts = null;
    }

    // Loads the next 5 fonts, to be cached
    function cacheNextFonts() {
        saveNextFontNames();
        loadFonts();
    }

    // Get the current 5 fonts.
    saveNextFontNames();
    loadFonts();

    return { getCurrentFontNames, cacheNextFonts };

})(fontOptions);
