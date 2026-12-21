(() => {
    const status = document.getElementById("status");
    let lastReportedEmulatorError = "";
    const sendStatus = message => {
        const text = String(message || "").slice(0, 500);
        status.textContent = text;
        // The PS1 page is nested inside Jupiter's sandboxed game-player frame.
        // The parent validates this event by checking the exact source window.
        window.parent.postMessage({ type: "jupiter-player-status", message: text }, "*");
    };
    const params = new URLSearchParams(window.location.search);
    let gameUrl;
    let biosUrl;
    try {
        gameUrl = new URL(params.get("game") || "");
        biosUrl = new URL(params.get("bios") || "");
    } catch {
        sendStatus("Choose a PlayStation game and BIOS in Jupiter Arcade, then start again.");
        return;
    }
    const validGame = url => url.origin === window.location.origin && /^\/rom\/[a-f0-9]{48}(?:\/[A-Za-z0-9_.-]{1,80})?$/.test(url.pathname);
    const validBios = url => url.origin === window.location.origin && /^\/rom\/[a-f0-9]{48}\/[A-Za-z0-9_.-]{1,80}$/.test(url.pathname);
    if (!validGame(gameUrl) || !validBios(biosUrl)) {
        sendStatus("The game or BIOS link expired. Choose both files again in Jupiter Arcade.");
        return;
    }

    const gameName = (params.get("name") || "PlayStation game").slice(0, 180);
    document.getElementById("gameName").textContent = gameName;
    sendStatus("Starting Jupiter's bundled PlayStation emulator…");
    // EmulatorJS debug mode requires the unminified emulator.js/emulator.css
    // files, which are not shipped in Jupiter. Keep the loader in production
    // mode so it loads the bundled emulator.min.js/emulator.min.css assets.
    window.EJS_DEBUG_XX = false;
    let startupTimer = setTimeout(() => {
        sendStatus("The PS1 core is still preparing this disc. Large multi-track archives can take a while to unpack; if it stays white, note this message and try again.");
    }, 60000);

    window.EJS_player = "#emulator";
    window.EJS_core = "psx";
    // Use the bundled compatibility build. It avoids requiring WebGL 2,
    // which has caused blank PS1 output on some Windows graphics drivers.
    window.EJS_forceLegacyCores = true;
    window.EJS_gameName = gameName;
    window.EJS_gameUrl = gameUrl.href;
    window.EJS_biosUrl = biosUrl.href;
    window.EJS_pathtodata = `${window.location.origin}/psx/data/`;
    window.EJS_startOnLoaded = true;
    window.EJS_onGameStart = () => {
        clearTimeout(startupTimer);
        sendStatus(`${gameName} is running. Gamepad and keyboard controls are available.`);
    };
    window.EJS_onSaveState = () => {};

    window.addEventListener("error", event => {
        if (event.message && !/wake.?lock|screen wake lock/i.test(event.message)) {
            clearTimeout(startupTimer);
            sendStatus(`PlayStation emulator error: ${event.message}`);
        }
    });
    window.addEventListener("unhandledrejection", event => {
        const message = event.reason?.message || event.reason;
        if (/wake.?lock|screen wake lock|permissions policy/i.test(String(message || ""))) {
            event.preventDefault();
            sendStatus("Screen wake lock is unavailable; PS1 emulation will continue without it.");
            return;
        }
        if (message) {
            clearTimeout(startupTimer);
            sendStatus(`PlayStation emulator error: ${message}`);
        }
    });

    for (const method of ["error", "warn"]) {
        const original = console[method].bind(console);
        console[method] = (...args) => {
            const message = args.map(value => value instanceof Error ? value.message : String(value)).join(" ").slice(0, 400);
            if (message && /(failed|error|network|core|rom|cue|bios)/i.test(message)
                && !/wake.?lock|screen wake lock/i.test(message) && message !== lastReportedEmulatorError) {
                lastReportedEmulatorError = message;
                sendStatus(`PS1 diagnostic: ${message}`);
            }
            original(...args);
        };
    }
    const emulatorElement = document.getElementById("emulator");
    if (emulatorElement) {
        new MutationObserver(() => {
            const errorElement = emulatorElement.querySelector(".ejs_message_error");
            const message = errorElement?.textContent?.trim();
            if (message && message !== lastReportedEmulatorError) {
                lastReportedEmulatorError = message;
                sendStatus(`PS1 core: ${message}`);
            }
        }).observe(emulatorElement, { childList: true, characterData: true, subtree: true });
    }

    const loader = document.createElement("script");
    loader.src = `${window.EJS_pathtodata}loader.js`;
    loader.onerror = () => {
        clearTimeout(startupTimer);
        sendStatus("Jupiter could not load its bundled PlayStation core. Close the player and try again.");
    };
    document.body.append(loader);
})();
