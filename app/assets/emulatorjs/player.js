(() => {
    const expectedOrigin = window.location.origin;
    const title = document.getElementById("gameTitle");
    const status = document.getElementById("playerStatus");
    const game = document.getElementById("game");
    let dsFrame = null;
    let psxFrame = null;
    let psxFrameResponseTimer = null;
    let psxFrameStatusPoll = null;
    let psxFrameReportedStatus = false;

    const reportStatus = message => {
        const text = String(message || "").slice(0, 500);
        status.textContent = text;
        window.parent.postMessage({ type: "jupiter-player-status", message: text }, "*");
    };

    window.addEventListener("error", event => {
        // Chromium can emit this benign warning during layout changes. It is
        // not an emulator failure and should not replace the video diagnostics.
        if (event.message?.includes("ResizeObserver loop completed with undelivered notifications")) return;
        if (event.message) reportStatus(`Emulator error: ${event.message}`);
    });
    window.addEventListener("unhandledrejection", event => {
        const reason = event.reason?.message || event.reason;
        if (String(reason || "").includes("ResizeObserver loop completed with undelivered notifications")) return;
        if (reason) reportStatus(`Emulator error: ${reason}`);
    });

    window.addEventListener("message", event => {
        if (event.source !== window.parent || !event.data || event.data.type !== "jupiter-load-rom") return;
        const system = String(event.data.system || "");
        let gameUrl;
        try { gameUrl = new URL(String(event.data.gameUrl || "")); } catch { return; }
        if (!gameUrl || gameUrl.origin !== expectedOrigin || !/^\/rom\/[a-f0-9]{48}(?:\/[A-Za-z0-9_.-]{1,80})?$/.test(gameUrl.pathname)) return;

        if (system === "psx") {
            let biosUrl;
            try { biosUrl = new URL(String(event.data.biosUrl || "")); } catch { return; }
            if (biosUrl.origin !== expectedOrigin || !/^\/rom\/[a-f0-9]{48}\/[A-Za-z0-9_.-]{1,80}$/.test(biosUrl.pathname)) return;
            const gameName = String(event.data.gameName || "PlayStation game").slice(0, 180);
            clearTimeout(psxFrameResponseTimer);
            clearInterval(psxFrameStatusPoll);
            psxFrameReportedStatus = false;
            title.textContent = gameName;
            game.replaceChildren();
            psxFrame = document.createElement("iframe");
            psxFrame.title = "Jupiter PlayStation 1 emulator";
            psxFrame.allow = "autoplay; fullscreen; gamepad";
            psxFrame.referrerPolicy = "no-referrer";
            psxFrame.src = `/psx.html?game=${encodeURIComponent(gameUrl.href)}&bios=${encodeURIComponent(biosUrl.href)}&name=${encodeURIComponent(gameName)}`;
            psxFrame.style.cssText = "display:block;width:100%;height:100%;border:0;background:#050505";
            const thisPsxFrame = psxFrame;
            thisPsxFrame.addEventListener("load", () => {
                if (psxFrame !== thisPsxFrame) return;
                if (!psxFrameReportedStatus) {
                    reportStatus("The PS1 player page loaded. Starting the emulator…");
                    psxFrameResponseTimer = setTimeout(() => {
                        if (psxFrame === thisPsxFrame && !psxFrameReportedStatus) {
                            reportStatus("The PS1 page opened but did not start its script. Check whether Jupiter's PS1 files were blocked or removed, then try again.");
                        }
                    }, 10000);
                }
                let lastInnerStatus = "Starting Jupiter's local emulator…";
                psxFrameStatusPoll = setInterval(() => {
                    if (psxFrame !== thisPsxFrame) {
                        clearInterval(psxFrameStatusPoll);
                        return;
                    }
                    try {
                        const innerStatus = thisPsxFrame.contentDocument?.getElementById("status")?.textContent?.trim();
                        if (innerStatus && innerStatus !== lastInnerStatus) {
                            lastInnerStatus = innerStatus;
                            psxFrameReportedStatus = true;
                            clearTimeout(psxFrameResponseTimer);
                            reportStatus(innerStatus);
                        }
                    } catch {
                        // The source-checked postMessage below remains the fallback.
                    }
                }, 400);
            }, { once: true });
            thisPsxFrame.addEventListener("error", () => {
                if (psxFrame === thisPsxFrame) reportStatus("Jupiter could not open its local PS1 player page. Close the game and try launching again.");
            }, { once: true });
            game.append(psxFrame);
            reportStatus(`Loading the PlayStation core for ${gameName}…`);
            return;
        }
        if (system !== "ds") return;

        const gameName = String(event.data.gameName || "Game").slice(0, 180);
        title.textContent = gameName;
        status.textContent = `Preparing Nintendo DS…`;
        game.replaceChildren();

        // GB/GBC/GBA are opened by the SkyEmu page. DS uses the embedded
        // melonDS software renderer, avoiding the obsolete WebGL cores.
        dsFrame = document.createElement("iframe");
        dsFrame.title = "Jupiter Nintendo DS emulator";
        dsFrame.allow = "autoplay; fullscreen";
        dsFrame.referrerPolicy = "no-referrer";
        dsFrame.src = "/melonds/index.html?jupiter=1";
        dsFrame.style.cssText = "display:block;width:100%;height:100%;border:0;background:#050505";
        dsFrame.addEventListener("load", () => {
            dsFrame?.contentWindow?.postMessage({
                type: "jupiter-load-rom",
                gameUrl: gameUrl.href,
                gameName
            }, expectedOrigin);
        }, { once: true });
        game.append(dsFrame);
        reportStatus(`Starting the built-in melonDS core for ${gameName}…`);
    });

    window.addEventListener("message", event => {
        if (psxFrame && event.source === psxFrame.contentWindow && event.data?.type === "jupiter-player-status") {
            psxFrameReportedStatus = true;
            clearTimeout(psxFrameResponseTimer);
            reportStatus(event.data.message);
            return;
        }
        if (event.origin !== expectedOrigin) return;
        if (!dsFrame || event.source !== dsFrame.contentWindow) return;
        if (event.data?.type === "jupiter-player-status") reportStatus(event.data.message);
    });
})();
