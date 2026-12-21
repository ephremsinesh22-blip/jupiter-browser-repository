// Small self-contained games for Jupiter Arcade. This file uses no network resources.
(() => {
    "use strict";

    const gameCards = Array.from(document.querySelectorAll(".game-card"));
    const gameCatalog = document.getElementById("gameCatalog");
    const gameFilters = document.getElementById("gameFilters");
    const activeGamePanel = document.getElementById("activeGamePanel");
    const activeGameTitle = document.getElementById("activeGameTitle");
    const activeGameInstructions = document.getElementById("activeGameInstructions");
    const activeGameStatus = document.getElementById("activeGameStatus");
    const activeGameBest = document.getElementById("activeGameBest");
    const gameSurface = document.getElementById("gameSurface");
    const backToGameCatalog = document.getElementById("backToGameCatalog");
    const offlineNotice = document.getElementById("offlineNotice");
    const offlineMessage = document.getElementById("offlineMessage");
    const retryOfflineButton = document.getElementById("retryOfflineButton");
    const dismissOfflineNotice = document.getElementById("dismissOfflineNotice");
    let activeGameId = "";
    let activeCleanup = () => {};
    let failedPageUrl = "";
    const ARCADE_BESTS_KEY = "jupiter.arcade.personal-bests.v1";
    let arcadeBests = readArcadeBests();

    function readArcadeBests() {
        try {
            const value = JSON.parse(localStorage.getItem(ARCADE_BESTS_KEY) || "{}");
            return value && typeof value === "object" && !Array.isArray(value) ? value : {};
        } catch {
            return {};
        }
    }

    function writeArcadeBests() {
        try { localStorage.setItem(ARCADE_BESTS_KEY, JSON.stringify(arcadeBests)); } catch {}
    }

    function formatBest(game, entry) {
        if (!entry || !Number.isFinite(Number(entry.value))) return "Personal best: none yet";
        const value = game.formatBest ? game.formatBest(Number(entry.value)) : String(entry.value);
        return `Personal best · ${game.bestLabel || "Score"}: ${value}`;
    }

    function recordArcadeBest(id, value, game) {
        const candidate = Number(value);
        if (!Number.isFinite(candidate) || candidate <= 0) return;
        const previous = Number(arcadeBests[id]?.value);
        const improved = !Number.isFinite(previous) || (game.lowerIsBetter ? candidate < previous : candidate > previous);
        if (improved) {
            arcadeBests[id] = { value: candidate };
            writeArcadeBests();
            void window.jupiterAPI.recordArcadePersonalBest(id, candidate, Boolean(game.lowerIsBetter)).then(result => {
                if (!result?.success) throw new Error(result?.error || "Could not save the score to this profile.");
                const saved = Number(result.bests?.[id]?.value);
                if (!Number.isFinite(saved)) return;
                arcadeBests[id] = { value: saved };
                writeArcadeBests();
                if (activeGameId === id) activeGameBest.textContent = formatBest(game, arcadeBests[id]);
            }).catch(error => console.warn("Could not save Arcade personal best:", error));
        }
        activeGameBest.textContent = formatBest(game, arcadeBests[id]);
    }

    async function loadArcadeBests() {
        try {
            const result = await window.jupiterAPI.getArcadePersonalBests();
            if (!result?.success) throw new Error(result?.error || "Could not load saved scores.");
            // Keep the prior localStorage scores as a migration source for builds
            // where Electron's file URL changed between runtime versions.
            const legacyBests = { ...arcadeBests };
            arcadeBests = { ...(result.bests || {}) };
            for (const [id, entry] of Object.entries(legacyBests)) {
                const game = games[id];
                const candidate = Number(entry?.value);
                if (!game || !Number.isFinite(candidate) || candidate <= 0) continue;
                const previous = Number(arcadeBests[id]?.value);
                const improved = !Number.isFinite(previous) || (game.lowerIsBetter ? candidate < previous : candidate > previous);
                if (!improved) continue;
                arcadeBests[id] = { value: candidate };
                try {
                    const saved = await window.jupiterAPI.recordArcadePersonalBest(id, candidate, Boolean(game.lowerIsBetter));
                    const canonical = Number(saved?.bests?.[id]?.value);
                    if (saved?.success && Number.isFinite(canonical)) arcadeBests[id] = { value: canonical };
                } catch (error) {
                    console.warn("Could not migrate an Arcade personal best:", error);
                }
            }
            writeArcadeBests();
            if (activeGameId && games[activeGameId]) {
                activeGameBest.textContent = formatBest(games[activeGameId], arcadeBests[activeGameId]);
            }
        } catch (error) {
            console.warn("Could not load Arcade personal bests:", error);
        }
    }

    function make(tag, className, text) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        if (text !== undefined) element.textContent = text;
        return element;
    }

    function addAction(parent, label, onClick) {
        const button = make("button", "game-action", label);
        button.type = "button";
        button.addEventListener("click", onClick);
        parent.appendChild(button);
        return button;
    }

    function showCatalog() {
        activeCleanup();
        activeCleanup = () => {};
        activeGameId = "";
        activeGamePanel.hidden = true;
        gameCatalog.hidden = false;
    }

    function launchGame(id) {
        const game = games[id];
        if (!game) return;
        activeCleanup();
        activeCleanup = () => {};
        activeGameId = id;
        gameCatalog.hidden = true;
        activeGamePanel.hidden = false;
        activeGameTitle.textContent = game.title;
        activeGameInstructions.textContent = game.instructions;
        activeGameStatus.textContent = "";
        activeGameBest.textContent = formatBest(game, readArcadeBests()[id]);
        gameSurface.replaceChildren();
        activeCleanup = game.start(gameSurface, message => {
            activeGameStatus.textContent = message;
        }, value => recordArcadeBest(id, value, game)) || (() => {});
    }

    gameCards.forEach(card => {
        card.addEventListener("click", () => launchGame(card.dataset.game));
    });

    gameFilters.addEventListener("click", event => {
        const button = event.target.closest("[data-game-filter]");
        if (!button) return;
        const category = button.dataset.gameFilter;
        gameFilters.querySelectorAll("[data-game-filter]").forEach(filter => {
            const selected = filter === button;
            filter.classList.toggle("selected", selected);
            filter.setAttribute("aria-pressed", String(selected));
        });
        gameCards.forEach(card => {
            card.hidden = category !== "all" && card.dataset.category !== category;
        });
    });

    backToGameCatalog.addEventListener("click", showCatalog);
    dismissOfflineNotice.addEventListener("click", () => {
        offlineNotice.hidden = true;
        failedPageUrl = "";
    });
    retryOfflineButton.addEventListener("click", () => {
        if (failedPageUrl) {
            window.dispatchEvent(new CustomEvent("jupiter-retry-offline-page", { detail: failedPageUrl }));
        }
    });

    function setOfflineError(message, url) {
        offlineMessage.textContent = message || "Play a game while Jupiter waits for the connection.";
        failedPageUrl = /^https?:\/\//i.test(String(url || "")) ? String(url) : "";
        retryOfflineButton.hidden = !failedPageUrl;
        offlineNotice.hidden = false;
    }

    function clearOfflineError() {
        offlineNotice.hidden = true;
        failedPageUrl = "";
    }

    function setVisible(visible) {
        if (!visible && activeGameId) showCatalog();
    }

    function addCanvas(parent, width, height, label) {
        const canvas = make("canvas", "arcade-canvas");
        canvas.width = width;
        canvas.height = height;
        canvas.setAttribute("aria-label", label);
        parent.appendChild(canvas);
        return canvas;
    }

    function randomItem(items) {
        return items[Math.floor(Math.random() * items.length)];
    }

    function shuffle(items) {
        for (let index = items.length - 1; index > 0; index--) {
            const other = Math.floor(Math.random() * (index + 1));
            [items[index], items[other]] = [items[other], items[index]];
        }
        return items;
    }

    function lineWinner(board, mark) {
        const lines = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8],
            [0, 3, 6], [1, 4, 7], [2, 5, 8],
            [0, 4, 8], [2, 4, 6]
        ];
        return lines.some(line => line.every(index => board[index] === mark));
    }

    const games = {
        dino: {
            title: "Dino Dash",
            instructions: "Press Space or ↑ to jump, ↓ to duck, or tap the game. See how far you can run.",
            bestLabel: "Distance",
            formatBest: value => `${value}m`,
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const canvas = addCanvas(root, 640, 250, "Dino Dash runner game");
                const ctx = canvas.getContext("2d");
                const duckButton = addAction(actions, "Hold to duck", () => {});
                const restartButton = addAction(actions, "Start / restart", restart);
                root.prepend(actions);
                const ground = 202;
                const keys = new Set();
                let runnerY = ground - 42;
                let velocityY = 0;
                let obstacles = [];
                let distance = 0;
                let speed = 270;
                let spawnIn = 0.8;
                let last = 0;
                let running = false;
                let over = false;
                let raf = 0;
                let lastShownScore = -1;
                const jump = () => {
                    if (!running || over) { restart(); return; }
                    if (runnerY >= ground - 43) velocityY = -590;
                };
                function restart() {
                    runnerY = ground - 43; velocityY = 0; obstacles = []; distance = 0;
                    speed = 270; spawnIn = 0.7; running = true; over = false; lastShownScore = -1;
                    last = performance.now(); setStatus("Distance: 0 · Space/↑ jump · ↓ duck");
                }
                const onKey = event => {
                    const key = event.key.toLowerCase();
                    if ([" ", "arrowup", "arrowdown"].includes(key)) event.preventDefault();
                    if (event.type === "keydown") {
                        keys.add(key);
                        if (key === " " || key === "arrowup" || key === "w") jump();
                    } else keys.delete(key);
                };
                const onTap = event => { event.preventDefault(); jump(); };
                const holdDuck = event => { event.preventDefault(); keys.add("arrowdown"); duckButton.setPointerCapture?.(event.pointerId); };
                const releaseDuck = () => keys.delete("arrowdown");
                duckButton.addEventListener("pointerdown", holdDuck);
                duckButton.addEventListener("pointerup", releaseDuck);
                duckButton.addEventListener("pointercancel", releaseDuck);
                duckButton.addEventListener("lostpointercapture", releaseDuck);
                canvas.addEventListener("pointerdown", onTap);
                document.addEventListener("keydown", onKey);
                document.addEventListener("keyup", onKey);
                const draw = () => {
                    const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
                    sky.addColorStop(0, "#bde9ff"); sky.addColorStop(1, "#f4f6dd");
                    ctx.fillStyle = sky; ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.fillStyle = "#f7c75f"; ctx.beginPath(); ctx.arc(520, 52, 22, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = "#d5e8cb"; ctx.beginPath(); ctx.moveTo(0, ground); ctx.lineTo(80, 126); ctx.lineTo(168, ground); ctx.lineTo(290, 145); ctx.lineTo(420, ground); ctx.lineTo(540, 135); ctx.lineTo(640, ground); ctx.fill();
                    ctx.strokeStyle = "#586d67"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, ground + 1); ctx.lineTo(640, ground + 1); ctx.stroke();
                    ctx.fillStyle = "#697d74"; for (let x = 15 - (distance * 12) % 74; x < 640; x += 74) ctx.fillRect(x, ground + 14, 22, 3);
                    obstacles.forEach(item => {
                        ctx.fillStyle = item.kind === "bird" ? "#6e5445" : "#317b4a";
                        if (item.kind === "bird") {
                            const flap = Math.sin(distance * 8 + item.x) * 7;
                            ctx.fillRect(item.x, item.y, 35, 14); ctx.fillRect(item.x + 9, item.y - flap, 16, 4);
                            ctx.fillStyle = "#1f2937"; ctx.fillRect(item.x + 28, item.y + 4, 4, 4);
                        } else {
                            ctx.fillRect(item.x + 8, item.y, 13, ground - item.y);
                            ctx.fillRect(item.x, item.y + 14, 9, 6); ctx.fillRect(item.x - 3, item.y + 5, 7, 17);
                            if (item.tall) { ctx.fillRect(item.x + 21, item.y - 12, 10, ground - item.y + 12); ctx.fillRect(item.x + 29, item.y + 12, 8, 5); }
                        }
                    });
                    const ducking = keys.has("arrowdown") || keys.has("s");
                    const h = ducking && runnerY >= ground - 48 ? 25 : 43;
                    const y = runnerY + 43 - h;
                    ctx.fillStyle = "#4c5d74"; ctx.fillRect(86, y + 10, ducking ? 45 : 34, h - 10);
                    ctx.fillRect(108, y, 28, 23); ctx.fillStyle = "#d9efff"; ctx.fillRect(128, y + 6, 4, 4);
                    ctx.fillStyle = "#334155"; ctx.fillRect(ducking ? 91 : 92, y + h - 5, 8, 7); ctx.fillRect(ducking ? 119 : 110, y + h - 5, 8, 7);
                    ctx.fillStyle = "#334155"; ctx.font = "bold 15px system-ui"; ctx.textAlign = "right";
                    ctx.fillText(`DIST ${String(Math.floor(distance)).padStart(5, "0")}`, 620, 26);
                    if (!running || over) {
                        ctx.fillStyle = "#122033cc"; ctx.fillRect(0, 0, canvas.width, canvas.height);
                        ctx.fillStyle = "white"; ctx.textAlign = "center"; ctx.font = "bold 25px system-ui";
                        ctx.fillText(over ? "Run over" : "Ready to run?", canvas.width / 2, 105);
                        ctx.font = "16px system-ui"; ctx.fillText(over ? "Press Space or tap Start / restart" : "Press Space or tap the game to begin", canvas.width / 2, 137);
                    }
                };
                const frame = now => {
                    const dt = Math.min(0.04, Math.max(0, (now - (last || now)) / 1000)); last = now;
                    if (running && !over) {
                        distance += dt * speed / 30; speed = Math.min(560, 270 + distance * 1.35);
                        velocityY += 1550 * dt; runnerY += velocityY * dt;
                        if (runnerY > ground - 43) { runnerY = ground - 43; velocityY = 0; }
                        spawnIn -= dt;
                        if (spawnIn <= 0) {
                            const bird = distance > 20 && Math.random() < 0.22;
                            obstacles.push({ x: 660, kind: bird ? "bird" : "cactus", y: bird ? ground - 74 - Math.random() * 20 : ground - 34 - Math.random() * 10, tall: Math.random() < 0.35, w: bird ? 35 : 34 });
                            spawnIn = Math.max(0.55, 1.05 + Math.random() * 0.65 - (speed - 270) / 800);
                        }
                        obstacles.forEach(item => { item.x -= speed * dt; });
                        obstacles = obstacles.filter(item => item.x > -55);
                        const ducking = keys.has("arrowdown") || keys.has("s");
                        const playerTop = ducking && runnerY >= ground - 48 ? runnerY + 18 : runnerY;
                        const playerH = ducking && runnerY >= ground - 48 ? 25 : 40;
                        if (obstacles.some(item => item.x < 132 && item.x + item.w > 88 && item.y < playerTop + playerH - 3 && item.y + (item.kind === "bird" ? 14 : ground - item.y) > playerTop + 3)) {
                            over = true; running = false; recordBest(Math.floor(distance));
                            setStatus(`Run ended · Distance: ${Math.floor(distance)} · Restart to run again.`);
                        }
                        const score = Math.floor(distance);
                        if (!over && Math.floor(score / 10) !== lastShownScore) { lastShownScore = Math.floor(score / 10); setStatus(`Distance: ${score} · Speed: ${Math.round(speed / 30)}×`); }
                    }
                    draw(); raf = requestAnimationFrame(frame);
                };
                draw(); raf = requestAnimationFrame(frame);
                return () => {
                    cancelAnimationFrame(raf); document.removeEventListener("keydown", onKey); document.removeEventListener("keyup", onKey);
                    canvas.removeEventListener("pointerdown", onTap); duckButton.removeEventListener("pointerdown", holdDuck);
                    duckButton.removeEventListener("pointerup", releaseDuck); duckButton.removeEventListener("pointercancel", releaseDuck); duckButton.removeEventListener("lostpointercapture", releaseDuck);
                };
            }
        },
        surf: {
            title: "Wave Rider",
            instructions: "Use ←/→ or A/D to switch lanes. On touchscreens, swipe sideways. Avoid rocks and collect shells.",
            bestLabel: "Distance",
            formatBest: value => `${value}m`,
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const modeLabel = make("label", "game-mode-label", "Mode");
                const mode = make("select", "game-mode-select");
                [["endless", "Endless"], ["time", "60-second time trial"], ["zigzag", "Zigzag challenge"]].forEach(([value, label]) => mode.add(new Option(label, value)));
                modeLabel.appendChild(mode); actions.appendChild(modeLabel);
                const canvas = addCanvas(root, 640, 360, "Wave Rider surf game");
                const ctx = canvas.getContext("2d");
                const restartButton = addAction(actions, "Start / restart", restart);
                root.prepend(actions);
                let lane = 0, items = [], distance = 0, shells = 0, elapsed = 0, spawnIn = 1, last = 0, started = false, over = false, raf = 0, previousLaneAt = 0, swipeStart = null;
                const laneX = (which, depth) => canvas.width / 2 + which * (24 + depth * 91);
                function restart() {
                    lane = 0; items = []; distance = 0; shells = 0; elapsed = 0; spawnIn = 0.6; previousLaneAt = 0;
                    started = true; over = false; last = performance.now();
                    setStatus(mode.value === "time" ? "Time trial · 60 seconds" : mode.value === "zigzag" ? "Zigzag · Switch lanes often" : "Distance: 0 · Shells: 0");
                }
                const shiftLane = direction => {
                    if (!started || over) { restart(); return; }
                    const next = Math.max(-1, Math.min(1, lane + direction));
                    if (next !== lane) { lane = next; previousLaneAt = elapsed; }
                };
                const onKey = event => {
                    if (event.type !== "keydown" || event.repeat) return;
                    if (["arrowleft", "arrowright", "a", "d"].includes(event.key.toLowerCase())) event.preventDefault();
                    if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") shiftLane(-1);
                    if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") shiftLane(1);
                    if (event.key === " " && (!started || over)) restart();
                };
                const onPointerDown = event => { swipeStart = { x: event.clientX, y: event.clientY }; canvas.setPointerCapture?.(event.pointerId); };
                const onPointerUp = event => {
                    if (!swipeStart) return;
                    const dx = event.clientX - swipeStart.x; swipeStart = null;
                    if (Math.abs(dx) > 20) shiftLane(dx < 0 ? -1 : 1);
                };
                document.addEventListener("keydown", onKey); canvas.addEventListener("pointerdown", onPointerDown); canvas.addEventListener("pointerup", onPointerUp);
                const draw = now => {
                    const sky = ctx.createLinearGradient(0, 0, 0, 120); sky.addColorStop(0, "#a9e8ff"); sky.addColorStop(1, "#fff1c1"); ctx.fillStyle = sky; ctx.fillRect(0, 0, 640, 360);
                    ctx.fillStyle = "#f5cb65"; ctx.beginPath(); ctx.arc(520, 46, 22, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = "#61b8a5"; ctx.beginPath(); ctx.moveTo(0, 102); ctx.lineTo(84, 62); ctx.lineTo(152, 106); ctx.lineTo(234, 68); ctx.lineTo(330, 104); ctx.lineTo(430, 58); ctx.lineTo(510, 103); ctx.lineTo(586, 66); ctx.lineTo(640, 95); ctx.lineTo(640, 360); ctx.lineTo(0, 360); ctx.fill();
                    ctx.fillStyle = "#168b9b"; ctx.fillRect(0, 104, 640, 256);
                    for (let i = 0; i < 13; i++) {
                        const y = 120 + i * 21 + ((now / 28) % 21); const half = 38 + (y - 100) * 0.48;
                        ctx.strokeStyle = i % 2 ? "#8be4d4" : "#6accc3"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(320 - half, y); ctx.lineTo(320 + half, y); ctx.stroke();
                    }
                    ctx.strokeStyle = "#a6f0df"; ctx.lineWidth = 2;
                    for (const boundary of [-1, 0, 1, 2]) { ctx.beginPath(); ctx.moveTo(320 + boundary * 18, 102); ctx.lineTo(320 + boundary * 117, 360); ctx.stroke(); }
                    items.slice().sort((a, b) => a.depth - b.depth).forEach(item => {
                        const x = laneX(item.lane, item.depth); const y = 104 + item.depth * 246; const size = 8 + item.depth * 25;
                        if (item.type === "shell") {
                            ctx.fillStyle = "#ffe98a"; ctx.beginPath(); ctx.arc(x, y, size * 0.45, Math.PI, 0); ctx.lineTo(x + size * 0.45, y + size * 0.25); ctx.lineTo(x - size * 0.45, y + size * 0.25); ctx.fill();
                        } else {
                            ctx.fillStyle = item.type === "reef" ? "#8d6c55" : "#5c6b73";
                            ctx.beginPath(); ctx.ellipse(x, y, size * 0.72, size * 0.38, 0, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = "#fff7d6"; ctx.beginPath(); ctx.ellipse(x - size * 0.18, y - size * 0.18, size * 0.28, size * 0.12, 0, 0, Math.PI * 2); ctx.fill();
                        }
                    });
                    const px = laneX(lane, 1); const py = 318;
                    ctx.fillStyle = "#ff8e62"; ctx.beginPath(); ctx.moveTo(px, py - 28); ctx.lineTo(px - 23, py + 16); ctx.quadraticCurveTo(px, py + 25, px + 23, py + 16); ctx.closePath(); ctx.fill();
                    ctx.fillStyle = "#224d68"; ctx.beginPath(); ctx.ellipse(px, py - 29, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = "#123047"; ctx.font = "bold 15px system-ui"; ctx.textAlign = "right"; ctx.fillText(`DIST ${Math.floor(distance)}  ·  SHELLS ${shells}`, 620, 25);
                    if (!started || over) {
                        ctx.fillStyle = "#10283bbd"; ctx.fillRect(0, 0, 640, 360); ctx.fillStyle = "white"; ctx.textAlign = "center"; ctx.font = "bold 26px system-ui";
                        ctx.fillText(over ? "Ride finished" : "Catch a wave", 320, 160); ctx.font = "16px system-ui"; ctx.fillText(over ? "Choose a mode and start another ride" : "Choose a mode, then press Start / restart", 320, 190);
                    }
                };
                const frame = now => {
                    const dt = Math.min(0.04, Math.max(0, (now - (last || now)) / 1000)); last = now;
                    if (started && !over) {
                        elapsed += dt; distance += dt * 31; spawnIn -= dt;
                        if (mode.value === "time" && elapsed >= 60) { over = true; recordBest(Math.floor(distance)); setStatus(`Time! Distance: ${Math.floor(distance)} · Shells: ${shells}`); }
                        if (mode.value === "zigzag" && elapsed - previousLaneAt > 6) { over = true; recordBest(Math.floor(distance)); setStatus(`Zigzag missed · Distance: ${Math.floor(distance)} · Shells: ${shells}`); }
                        if (spawnIn <= 0 && !over) {
                            const type = Math.random() < 0.24 ? "shell" : Math.random() < 0.4 ? "reef" : "rock";
                            items.push({ lane: Math.floor(Math.random() * 3) - 1, depth: 0, type });
                            spawnIn = Math.max(0.42, 0.92 + Math.random() * 0.52 - Math.min(distance / 800, 0.28));
                        }
                        items.forEach(item => { item.depth += dt * (0.38 + Math.min(distance / 1800, 0.16)); });
                        for (const item of items) {
                            if (item.depth >= 0.9 && item.depth <= 1.03 && item.lane === lane) {
                                if (item.type === "shell") { shells += 1; item.depth = 1.1; }
                                else { over = true; recordBest(Math.floor(distance)); setStatus(`Wipeout · Distance: ${Math.floor(distance)} · Shells: ${shells} · Restart for another ride.`); break; }
                            }
                        }
                        items = items.filter(item => item.depth < 1.1);
                        if (!over && Math.floor(elapsed * 2) !== Math.floor((elapsed - dt) * 2)) {
                            if (mode.value === "time") setStatus(`Time left: ${Math.ceil(60 - elapsed)}s · Shells: ${shells}`);
                            else if (mode.value === "zigzag") setStatus(`Zigzag · Switch lanes in ${Math.ceil(6 - (elapsed - previousLaneAt))}s · Shells: ${shells}`);
                            else setStatus(`Distance: ${Math.floor(distance)} · Shells: ${shells}`);
                        }
                    }
                    draw(now); raf = requestAnimationFrame(frame);
                };
                draw(0); raf = requestAnimationFrame(frame);
                return () => { cancelAnimationFrame(raf); document.removeEventListener("keydown", onKey); canvas.removeEventListener("pointerdown", onPointerDown); canvas.removeEventListener("pointerup", onPointerUp); };
            }
        },
        orbit: {
            title: "Orbit Patrol",
            instructions: "Move with ←/→ or A/D and fire with Space. On touchscreens, drag to move and tap to fire.",
            bestLabel: "Score",
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const canvas = addCanvas(root, 640, 360, "Orbit Patrol space shooter game");
                const ctx = canvas.getContext("2d");
                const restartButton = addAction(actions, "Start / restart", restart);
                root.prepend(actions);
                const keys = new Set();
                const stars = Array.from({ length: 58 }, () => ({ x: Math.random() * 640, y: Math.random() * 360, r: 0.6 + Math.random() * 1.6, s: 8 + Math.random() * 28, phase: Math.random() * Math.PI * 2 }));
                let playerX = 320, bullets = [], enemies = [], score = 0, lives = 3, elapsed = 0, spawnIn = 0.4, fireIn = 0, last = 0, started = false, over = false, raf = 0, pointerDown = false;
                function restart() {
                    playerX = 320; bullets = []; enemies = []; score = 0; lives = 3; elapsed = 0; spawnIn = 0.4; fireIn = 0;
                    started = true; over = false; last = performance.now(); setStatus("Score: 0 · Shields: 3");
                }
                const onKey = event => {
                    const key = event.key.toLowerCase();
                    if (["arrowleft", "arrowright", " "].includes(key)) event.preventDefault();
                    if (event.type === "keydown") { keys.add(key); if ((!started || over) && key === " ") restart(); }
                    else keys.delete(key);
                };
                const setPointerX = event => {
                    const rect = canvas.getBoundingClientRect(); playerX = Math.max(22, Math.min(618, (event.clientX - rect.left) * canvas.width / rect.width));
                };
                const onPointerDown = event => { pointerDown = true; setPointerX(event); canvas.setPointerCapture?.(event.pointerId); };
                const onPointerMove = event => { if (pointerDown) setPointerX(event); };
                const onPointerUp = event => { pointerDown = false; setPointerX(event); if (!started || over) restart(); else bullets.push({ x: playerX, y: 300, speed: 440 }); };
                document.addEventListener("keydown", onKey); document.addEventListener("keyup", onKey);
                canvas.addEventListener("pointerdown", onPointerDown); canvas.addEventListener("pointermove", onPointerMove); canvas.addEventListener("pointerup", onPointerUp); canvas.addEventListener("pointercancel", () => { pointerDown = false; });
                const draw = () => {
                    ctx.fillStyle = "#090d20"; ctx.fillRect(0, 0, 640, 360);
                    stars.forEach(star => { ctx.fillStyle = `rgba(180,215,255,${0.48 + Math.sin(elapsed * 3 + star.phase) * 0.22})`; ctx.fillRect(star.x, star.y, star.r, star.r); });
                    ctx.fillStyle = "#bd74ff"; ctx.beginPath(); ctx.arc(515, 84, 42, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = "#f0a96b"; ctx.beginPath(); ctx.ellipse(515, 84, 61, 12, -0.2, 0, Math.PI * 2); ctx.strokeStyle = "#f0a96b"; ctx.lineWidth = 4; ctx.stroke();
                    bullets.forEach(bullet => { ctx.fillStyle = "#84f3ff"; ctx.fillRect(bullet.x - 2, bullet.y, 4, 12); });
                    enemies.forEach(enemy => {
                        ctx.fillStyle = enemy.color; ctx.beginPath(); ctx.moveTo(enemy.x, enemy.y - 13); ctx.lineTo(enemy.x + 14, enemy.y); ctx.lineTo(enemy.x, enemy.y + 13); ctx.lineTo(enemy.x - 14, enemy.y); ctx.closePath(); ctx.fill();
                        ctx.fillStyle = "#fff1ad"; ctx.fillRect(enemy.x - 3, enemy.y - 2, 6, 4);
                    });
                    ctx.fillStyle = "#61e6c2"; ctx.beginPath(); ctx.moveTo(playerX, 285); ctx.lineTo(playerX - 18, 318); ctx.lineTo(playerX, 311); ctx.lineTo(playerX + 18, 318); ctx.closePath(); ctx.fill();
                    ctx.fillStyle = "#b6fbff"; ctx.fillRect(playerX - 3, 291, 6, 11);
                    ctx.fillStyle = "white"; ctx.font = "bold 15px system-ui"; ctx.textAlign = "left"; ctx.fillText(`SCORE ${score}`, 18, 25); ctx.textAlign = "right"; ctx.fillText(`SHIELDS ${"♥".repeat(Math.max(0, lives))}`, 622, 25);
                    if (!started || over) {
                        ctx.fillStyle = "#050816cc"; ctx.fillRect(0, 0, 640, 360); ctx.fillStyle = "white"; ctx.textAlign = "center"; ctx.font = "bold 26px system-ui";
                        ctx.fillText(over ? "Patrol complete" : "Orbit Patrol", 320, 160); ctx.font = "16px system-ui"; ctx.fillText(over ? `Final score: ${score} · Start another patrol` : "Press Space or click Start / restart", 320, 190);
                    }
                };
                const frame = now => {
                    const dt = Math.min(0.04, Math.max(0, (now - (last || now)) / 1000)); last = now;
                    stars.forEach(star => { star.y += star.s * dt; if (star.y > 360) { star.y = 0; star.x = Math.random() * 640; } });
                    if (started && !over) {
                        elapsed += dt; spawnIn -= dt; fireIn -= dt;
                        if (keys.has("arrowleft") || keys.has("a")) playerX -= 290 * dt;
                        if (keys.has("arrowright") || keys.has("d")) playerX += 290 * dt;
                        playerX = Math.max(22, Math.min(618, playerX));
                        if (keys.has(" ") && fireIn <= 0) { bullets.push({ x: playerX, y: 300, speed: 440 }); fireIn = 0.18; }
                        if (spawnIn <= 0) {
                            const waveCount = Math.min(4, 1 + Math.floor(elapsed / 18));
                            for (let i = 0; i < waveCount; i++) enemies.push({ x: 36 + Math.random() * 568, y: -18 - i * 24, speed: 72 + Math.random() * 44 + elapsed * 1.3, color: ["#ff718b", "#ffbd66", "#c88bff"][Math.floor(Math.random() * 3)] });
                            spawnIn = Math.max(0.42, 1.05 - elapsed / 140);
                        }
                        bullets.forEach(bullet => { bullet.y -= bullet.speed * dt; }); bullets = bullets.filter(bullet => bullet.y > -16);
                        enemies.forEach(enemy => { enemy.y += enemy.speed * dt; enemy.x += Math.sin(elapsed * 2 + enemy.y * 0.02) * 34 * dt; });
                        for (const bullet of bullets) {
                            const hit = enemies.findIndex(enemy => Math.abs(enemy.x - bullet.x) < 17 && Math.abs(enemy.y - bullet.y) < 16);
                            if (hit >= 0) { enemies.splice(hit, 1); bullet.y = -30; score += 10; }
                        }
                        bullets = bullets.filter(bullet => bullet.y > -16);
                        enemies = enemies.filter(enemy => {
                            // Ramming a drone destroys it; shields are lost only when
                            // a drone actually flies past the ship.
                            if (Math.abs(enemy.x - playerX) < 24 && enemy.y > 285 && enemy.y < 325) return false;
                            if (enemy.y > 330) { lives -= 1; return false; }
                            return enemy.y < 380;
                        });
                        if (lives <= 0) { over = true; started = false; recordBest(score); setStatus(`Mission ended · Score: ${score} · Start again to relaunch.`); }
                        else if (Math.floor(elapsed * 2) !== Math.floor((elapsed - dt) * 2)) setStatus(`Score: ${score} · Shields: ${lives} · Drones cleared: ${score / 10}`);
                    }
                    draw(); raf = requestAnimationFrame(frame);
                };
                draw(); raf = requestAnimationFrame(frame);
                return () => { cancelAnimationFrame(raf); document.removeEventListener("keydown", onKey); document.removeEventListener("keyup", onKey); canvas.removeEventListener("pointerdown", onPointerDown); canvas.removeEventListener("pointermove", onPointerMove); canvas.removeEventListener("pointerup", onPointerUp); };
            }
        },
        snake: {
            title: "Snake",
            instructions: "Steer with the arrow keys or WASD. Eat the dots and avoid yourself.",
            bestLabel: "Score",
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const canvas = addCanvas(root, 400, 400, "Snake game board");
                const ctx = canvas.getContext("2d");
                const tile = 20;
                let snake;
                let direction;
                let nextDirection;
                let food;
                let score;
                let stopped;
                const restart = () => {
                    snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
                    direction = { x: 1, y: 0 };
                    nextDirection = direction;
                    food = { x: 15, y: 10 };
                    score = 0;
                    stopped = false;
                    setStatus("Score: 0");
                    draw();
                };
                const draw = () => {
                    ctx.fillStyle = "#101c2b";
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.fillStyle = "#fb7185";
                    ctx.beginPath();
                    ctx.arc(food.x * tile + tile / 2, food.y * tile + tile / 2, tile * 0.34, 0, Math.PI * 2);
                    ctx.fill();
                    snake.forEach((part, index) => {
                        ctx.fillStyle = index === 0 ? "#a3e635" : "#4ade80";
                        ctx.fillRect(part.x * tile + 2, part.y * tile + 2, tile - 4, tile - 4);
                    });
                };
                const step = () => {
                    if (stopped) return;
                    direction = nextDirection;
                    const head = {
                        x: (snake[0].x + direction.x + canvas.width / tile) % (canvas.width / tile),
                        y: (snake[0].y + direction.y + canvas.height / tile) % (canvas.height / tile)
                    };
                    const eating = head.x === food.x && head.y === food.y;
                    const body = eating ? snake : snake.slice(0, -1);
                    if (body.some(part => part.x === head.x && part.y === head.y)) {
                        stopped = true;
                        recordBest(score);
                        setStatus("Game over · Score: " + score + " · Restart to play again.");
                        return;
                    }
                    snake.unshift(head);
                    if (eating) {
                        score++;
                        do {
                            food = {
                                x: Math.floor(Math.random() * (canvas.width / tile)),
                                y: Math.floor(Math.random() * (canvas.height / tile))
                            };
                        } while (snake.some(part => part.x === food.x && part.y === food.y));
                    } else {
                        snake.pop();
                    }
                    setStatus("Score: " + score);
                    draw();
                };
                const onKey = event => {
                    if (document.getElementById("gamesPage").style.display === "none") return;
                    const keys = {
                        ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 },
                        ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
                        ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
                        ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }
                    };
                    const chosen = keys[event.key] || keys[event.key.toLowerCase()];
                    if (!chosen) return;
                    event.preventDefault();
                    if (chosen.x !== -direction.x || chosen.y !== -direction.y) nextDirection = chosen;
                };
                addAction(actions, "Restart", restart);
                root.prepend(actions);
                document.addEventListener("keydown", onKey);
                const timer = setInterval(step, 115);
                restart();
                return () => {
                    clearInterval(timer);
                    document.removeEventListener("keydown", onKey);
                };
            }
        },
        "2048": {
            title: "2048",
            instructions: "Use the arrow keys to slide matching tiles together. Make a 2048 tile.",
            bestLabel: "Score",
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const boardElement = make("div", "number-board");
                boardElement.setAttribute("role", "grid");
                root.append(actions, boardElement);
                let board;
                let score;
                let finished;
                const spawn = () => {
                    const blanks = [];
                    board.forEach((value, index) => { if (!value) blanks.push(index); });
                    if (blanks.length) board[randomItem(blanks)] = Math.random() < 0.9 ? 2 : 4;
                };
                const draw = () => {
                    boardElement.replaceChildren();
                    board.forEach(value => {
                        const tile = make("div", "number-tile" + (value ? " tile-" + Math.min(value, 2048) : ""), value ? String(value) : "");
                        tile.setAttribute("role", "gridcell");
                        boardElement.appendChild(tile);
                    });
                    setStatus("Score: " + score + (finished ? " · No more moves. Restart to play again." : ""));
                };
                const restart = () => {
                    board = Array(16).fill(0);
                    score = 0;
                    finished = false;
                    spawn();
                    spawn();
                    draw();
                };
                const slide = row => {
                    const compact = row.filter(Boolean);
                    for (let index = 0; index < compact.length - 1; index++) {
                        if (compact[index] === compact[index + 1]) {
                            compact[index] *= 2;
                            score += compact[index];
                            compact.splice(index + 1, 1);
                        }
                    }
                    while (compact.length < 4) compact.push(0);
                    return compact;
                };
                const move = key => {
                    const before = board.join(",");
                    const next = board.slice();
                    for (let line = 0; line < 4; line++) {
                        let cells;
                        if (key === "ArrowLeft" || key === "ArrowRight") {
                            cells = [0, 1, 2, 3].map(column => board[line * 4 + column]);
                            if (key === "ArrowRight") cells.reverse();
                            cells = slide(cells);
                            if (key === "ArrowRight") cells.reverse();
                            cells.forEach((value, column) => { next[line * 4 + column] = value; });
                        } else {
                            cells = [0, 1, 2, 3].map(row => board[row * 4 + line]);
                            if (key === "ArrowDown") cells.reverse();
                            cells = slide(cells);
                            if (key === "ArrowDown") cells.reverse();
                            cells.forEach((value, row) => { next[row * 4 + line] = value; });
                        }
                    }
                    board = next;
                    if (before !== board.join(",")) spawn();
                    const hasMoves = board.includes(0) || board.some((value, index) =>
                        (index % 4 < 3 && value === board[index + 1]) ||
                        (index < 12 && value === board[index + 4])
                    );
                    finished = !hasMoves;
                    recordBest(score);
                    draw();
                };
                const onKey = event => {
                    if (document.getElementById("gamesPage").style.display === "none" || !event.key.startsWith("Arrow")) return;
                    event.preventDefault();
                    if (!finished) move(event.key);
                };
                addAction(actions, "Restart", restart);
                document.addEventListener("keydown", onKey);
                restart();
                return () => document.removeEventListener("keydown", onKey);
            }
        },
        memory: {
            title: "Memory Match",
            instructions: "Turn over two cards at a time and find all eight matching pairs.",
            bestLabel: "Fewest tries",
            lowerIsBetter: true,
            formatBest: value => `${value} tries`,
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const board = make("div", "memory-board");
                root.append(actions, board);
                const icons = ["🌙", "⭐", "🪐", "☄️", "🌈", "🍀", "🐳", "🦊"];
                let cards;
                let open = [];
                let matches;
                let attempts;
                let locked = false;
                let timeout = null;
                let recorded = false;
                const draw = () => {
                    board.replaceChildren();
                    cards.forEach((card, index) => {
                        const button = make("button", "memory-card" + (card.open ? " revealed" : "") + (card.matched ? " matched" : ""), card.open || card.matched ? card.icon : "?");
                        button.type = "button";
                        button.setAttribute("aria-label", card.open || card.matched ? card.icon : "Hidden card");
                        button.disabled = card.matched || locked;
                        button.addEventListener("click", () => {
                            if (card.open || card.matched || locked) return;
                            card.open = true;
                            open.push(index);
                            if (open.length === 2) {
                                attempts++;
                                locked = true;
                                const [first, second] = open;
                                if (cards[first].icon === cards[second].icon) {
                                    cards[first].matched = true;
                                    cards[second].matched = true;
                                    matches++;
                                    open = [];
                                    locked = false;
                                    draw();
                                } else {
                                    draw();
                                    timeout = setTimeout(() => {
                                        cards[first].open = false;
                                        cards[second].open = false;
                                        open = [];
                                        locked = false;
                                        draw();
                                    }, 750);
                                }
                            } else {
                                draw();
                            }
                        });
                        board.appendChild(button);
                    });
                    update();
                };
                const update = () => {
                    if (matches === icons.length && !recorded) {
                        recorded = true;
                        recordBest(attempts);
                    }
                    setStatus(matches === icons.length
                        ? "You found every pair in " + attempts + " tries!"
                        : "Pairs: " + matches + "/" + icons.length + " · Tries: " + attempts);
                };
                const restart = () => {
                    if (timeout) clearTimeout(timeout);
                    timeout = null;
                    cards = shuffle([...icons, ...icons].map(icon => ({ icon, open: false, matched: false })));
                    open = [];
                    matches = 0;
                    attempts = 0;
                    locked = false;
                    recorded = false;
                    draw();
                };
                addAction(actions, "Shuffle and restart", restart);
                restart();
                return () => { if (timeout) clearTimeout(timeout); };
            }
        },
        minesweeper: {
            title: "Minesweeper",
            instructions: "Reveal safe squares. Right-click a square to mark a mine. Numbers show nearby mines.",
            bestLabel: "Fastest clear",
            lowerIsBetter: true,
            formatBest: value => `${value.toFixed(1)}s`,
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const boardElement = make("div", "mine-board");
                root.append(actions, boardElement);
                const size = 9;
                const mineCount = 10;
                let cells;
                let over;
                let opened;
                let flags;
                let startedAt = null;
                let completedIn = 0;
                const neighbors = index => {
                    const row = Math.floor(index / size);
                    const column = index % size;
                    const result = [];
                    for (let r = Math.max(0, row - 1); r <= Math.min(size - 1, row + 1); r++) {
                        for (let c = Math.max(0, column - 1); c <= Math.min(size - 1, column + 1); c++) {
                            const next = r * size + c;
                            if (next !== index) result.push(next);
                        }
                    }
                    return result;
                };
                const updateStatus = () => {
                    setStatus(over === "won"
                        ? `Field cleared in ${completedIn.toFixed(1)}s. Nice work!`
                        : over === "lost"
                            ? "Mine hit. Restart to try again."
                            : "Flags: " + flags + "/" + mineCount + " · Safe squares: " + opened + "/" + (size * size - mineCount));
                };
                const render = () => {
                    boardElement.replaceChildren();
                    cells.forEach((cell, index) => {
                        const button = make("button", "mine-cell" + (cell.open ? " opened" : "") + (cell.mine && over === "lost" ? " mine-hit" : ""), "");
                        button.type = "button";
                        button.setAttribute("aria-label", cell.open ? (cell.mine ? "Mine" : "Open square, " + cell.count + " nearby mines") : cell.flag ? "Flagged square" : "Hidden square");
                        if (cell.flag && !cell.open) {
                            button.textContent = "🚩";
                            button.classList.add("flagged");
                        } else if (cell.open && cell.mine) {
                            button.textContent = "✹";
                        } else if (cell.open && cell.count) {
                            button.textContent = String(cell.count);
                            button.classList.add("mine-number-" + cell.count);
                        }
                        button.addEventListener("click", () => reveal(index));
                        button.addEventListener("contextmenu", event => {
                            event.preventDefault();
                            toggleFlag(index);
                        });
                        boardElement.appendChild(button);
                    });
                    updateStatus();
                };
                const reveal = start => {
                    if (over || cells[start].open || cells[start].flag) return;
                    if (startedAt === null) startedAt = performance.now();
                    if (cells[start].mine) {
                        over = "lost";
                        cells[start].open = true;
                        render();
                        return;
                    }
                    const queue = [start];
                    while (queue.length) {
                        const index = queue.pop();
                        const cell = cells[index];
                        if (cell.open || cell.flag || cell.mine) continue;
                        cell.open = true;
                        opened++;
                        if (cell.count === 0) neighbors(index).forEach(next => {
                            if (!cells[next].open) queue.push(next);
                        });
                    }
                    if (opened === size * size - mineCount) {
                        over = "won";
                        completedIn = Math.max(0.1, Math.round((performance.now() - startedAt) / 100) / 10);
                        recordBest(completedIn);
                    }
                    render();
                };
                const toggleFlag = index => {
                    if (over || cells[index].open) return;
                    cells[index].flag = !cells[index].flag;
                    flags += cells[index].flag ? 1 : -1;
                    render();
                };
                const restart = () => {
                    cells = Array.from({ length: size * size }, () => ({ mine: false, open: false, flag: false, count: 0 }));
                    let placed = 0;
                    while (placed < mineCount) {
                        const index = Math.floor(Math.random() * cells.length);
                        if (cells[index].mine) continue;
                        cells[index].mine = true;
                        placed++;
                    }
                    cells.forEach((cell, index) => {
                        if (!cell.mine) cell.count = neighbors(index).filter(next => cells[next].mine).length;
                    });
                    over = "";
                    opened = 0;
                    flags = 0;
                    startedAt = null;
                    completedIn = 0;
                    render();
                };
                addAction(actions, "New field", restart);
                restart();
                return () => {};
            }
        },
        tictactoe: {
            title: "Tic-Tac-Toe",
            instructions: "You are X. Take turns with Jupiter and get three in a row.",
            bestLabel: "Fewest moves to win",
            lowerIsBetter: true,
            formatBest: value => `${value} moves`,
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const boardElement = make("div", "tic-board");
                root.append(actions, boardElement);
                let board;
                let gameOver;
                let waiting;
                let timer = null;
                let playerMoves = 0;
                const finish = () => {
                    if (lineWinner(board, "X")) {
                        gameOver = true;
                        recordBest(playerMoves);
                        setStatus("You win!");
                    } else if (lineWinner(board, "O")) {
                        gameOver = true;
                        setStatus("Jupiter wins this round.");
                    } else if (board.every(Boolean)) {
                        gameOver = true;
                        setStatus("It's a draw.");
                    }
                };
                const render = () => {
                    boardElement.replaceChildren();
                    board.forEach((mark, index) => {
                        const button = make("button", "tic-cell" + (mark ? " mark-" + mark.toLowerCase() : ""), mark);
                        button.type = "button";
                        button.setAttribute("aria-label", mark ? mark : "Empty square");
                        button.disabled = Boolean(mark) || gameOver || waiting;
                        button.addEventListener("click", () => {
                            if (gameOver || waiting || board[index]) return;
                            board[index] = "X";
                            playerMoves++;
                            finish();
                            if (gameOver) return render();
                            waiting = true;
                            render();
                            timer = setTimeout(playJupiter, 280);
                        });
                        boardElement.appendChild(button);
                    });
                    if (!gameOver) setStatus(waiting ? "Jupiter is thinking…" : "Your turn · X");
                };
                const chooseMove = mark => {
                    for (let index = 0; index < 9; index++) {
                        if (board[index]) continue;
                        board[index] = mark;
                        const wins = lineWinner(board, mark);
                        board[index] = "";
                        if (wins) return index;
                    }
                    return -1;
                };
                const playJupiter = () => {
                    waiting = false;
                    let choice = chooseMove("O");
                    if (choice < 0) choice = chooseMove("X");
                    if (choice < 0 && !board[4]) choice = 4;
                    if (choice < 0) {
                        const open = board.map((mark, index) => mark ? -1 : index).filter(index => index >= 0);
                        choice = open.length ? randomItem(open) : -1;
                    }
                    if (choice >= 0) board[choice] = "O";
                    finish();
                    render();
                };
                const restart = () => {
                    if (timer) clearTimeout(timer);
                    timer = null;
                    board = Array(9).fill("");
                    gameOver = false;
                    waiting = false;
                    playerMoves = 0;
                    render();
                };
                addAction(actions, "New round", restart);
                restart();
                return () => { if (timer) clearTimeout(timer); };
            }
        },
        breakout: {
            title: "Brick Breaker",
            instructions: "Move with the left/right arrows, A/D, or your mouse. Keep the ball in play.",
            bestLabel: "Bricks cleared",
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const canvas = addCanvas(root, 480, 320, "Brick Breaker game board");
                const ctx = canvas.getContext("2d");
                const keys = { left: false, right: false };
                const columns = 8;
                const rows = 4;
                const brickWidth = 48;
                const brickHeight = 15;
                const gap = 8;
                let bricks;
                let ball;
                let paddle;
                let score;
                let done;
                let raf = 0;
                const reset = () => {
                    bricks = Array.from({ length: rows }, (_, row) =>
                        Array.from({ length: columns }, (_, column) => ({
                            x: 20 + column * (brickWidth + gap),
                            y: 28 + row * (brickHeight + gap),
                            alive: true,
                            color: ["#fb7185", "#fbbf24", "#38bdf8", "#a78bfa"][row]
                        }))
                    );
                    ball = { x: 240, y: 255, dx: 3, dy: -3.2 };
                    paddle = { x: 190, y: 285, width: 100, height: 12 };
                    score = 0;
                    done = false;
                    setStatus("Bricks left: " + (rows * columns));
                    paint();
                };
                const paint = () => {
                    ctx.fillStyle = "#101c2b";
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    bricks.forEach(row => row.forEach(brick => {
                        if (!brick.alive) return;
                        ctx.fillStyle = brick.color;
                        ctx.fillRect(brick.x, brick.y, brickWidth, brickHeight);
                    }));
                    ctx.fillStyle = "#e2e8f0";
                    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
                    ctx.fillStyle = "#7dd3fc";
                    ctx.beginPath();
                    ctx.arc(ball.x, ball.y, 7, 0, Math.PI * 2);
                    ctx.fill();
                };
                const frame = () => {
                    if (!done) {
                        if (keys.left) paddle.x -= 6;
                        if (keys.right) paddle.x += 6;
                        paddle.x = Math.max(0, Math.min(canvas.width - paddle.width, paddle.x));
                        ball.x += ball.dx;
                        ball.y += ball.dy;
                        if (ball.x < 7 || ball.x > canvas.width - 7) ball.dx *= -1;
                        if (ball.y < 7) ball.dy = Math.abs(ball.dy);
                        if (ball.dy > 0 && ball.y + 7 >= paddle.y && ball.y - 7 <= paddle.y + paddle.height &&
                            ball.x >= paddle.x - 3 && ball.x <= paddle.x + paddle.width + 3) {
                            ball.dy = -Math.abs(ball.dy);
                            ball.dx = ((ball.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2)) * 4;
                        }
                        for (const row of bricks) {
                            for (const brick of row) {
                                if (brick.alive && ball.x >= brick.x && ball.x <= brick.x + brickWidth &&
                                    ball.y >= brick.y && ball.y <= brick.y + brickHeight && ball.dy < 0) {
                                    brick.alive = false;
                                    ball.dy *= -1;
                                    score++;
                                }
                            }
                        }
                        const remaining = bricks.flat().filter(brick => brick.alive).length;
                        if (ball.y > canvas.height + 8) {
                            done = true;
                            recordBest(score);
                            setStatus("Ball lost · Bricks cleared: " + score + " · Restart to try again.");
                        } else if (!remaining) {
                            done = true;
                            recordBest(score);
                            setStatus("Wall cleared! Great shot.");
                        } else {
                            setStatus("Bricks left: " + remaining);
                        }
                        paint();
                    }
                    raf = requestAnimationFrame(frame);
                };
                const onKey = event => {
                    const key = event.key.toLowerCase();
                    if (["arrowleft", "arrowright", "a", "d"].includes(key)) {
                        event.preventDefault();
                        if (key === "arrowleft" || key === "a") keys.left = event.type !== "keyup";
                        if (key === "arrowright" || key === "d") keys.right = event.type !== "keyup";
                    }
                };
                canvas.addEventListener("pointermove", event => {
                    const rect = canvas.getBoundingClientRect();
                    paddle.x = (event.clientX - rect.left) * canvas.width / rect.width - paddle.width / 2;
                });
                addAction(actions, "Restart", reset);
                document.addEventListener("keydown", onKey);
                document.addEventListener("keyup", onKey);
                reset();
                raf = requestAnimationFrame(frame);
                return () => {
                    cancelAnimationFrame(raf);
                    document.removeEventListener("keydown", onKey);
                    document.removeEventListener("keyup", onKey);
                };
            }
        },
        pong: {
            title: "Pong",
            instructions: "Move with W/S, the arrow keys, or your mouse. First to five points wins.",
            bestLabel: "Best win margin",
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const canvas = addCanvas(root, 480, 300, "Pong game board");
                const ctx = canvas.getContext("2d");
                const keys = { up: false, down: false };
                let playerY;
                let cpuY;
                let ball;
                let playerScore;
                let cpuScore;
                let done;
                let raf = 0;
                const paddleHeight = 72;
                const resetBall = direction => {
                    ball = { x: 240, y: 150, dx: direction * 3.4, dy: (Math.random() - 0.5) * 4 };
                };
                const restart = () => {
                    playerY = 114;
                    cpuY = 114;
                    playerScore = 0;
                    cpuScore = 0;
                    done = false;
                    resetBall(Math.random() > 0.5 ? 1 : -1);
                    setStatus("You 0 · Jupiter 0");
                    paint();
                };
                const paint = () => {
                    ctx.fillStyle = "#101c2b";
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                    ctx.strokeStyle = "#53657a";
                    ctx.setLineDash([7, 8]);
                    ctx.beginPath();
                    ctx.moveTo(240, 0);
                    ctx.lineTo(240, canvas.height);
                    ctx.stroke();
                    ctx.setLineDash([]);
                    ctx.fillStyle = "#e2e8f0";
                    ctx.fillRect(15, playerY, 10, paddleHeight);
                    ctx.fillRect(canvas.width - 25, cpuY, 10, paddleHeight);
                    ctx.beginPath();
                    ctx.arc(ball.x, ball.y, 7, 0, Math.PI * 2);
                    ctx.fillStyle = "#7dd3fc";
                    ctx.fill();
                    ctx.font = "24px Arial";
                    ctx.textAlign = "center";
                    ctx.fillText(String(playerScore), 190, 34);
                    ctx.fillText(String(cpuScore), 290, 34);
                };
                const frame = () => {
                    if (!done) {
                        if (keys.up) playerY -= 5;
                        if (keys.down) playerY += 5;
                        playerY = Math.max(0, Math.min(canvas.height - paddleHeight, playerY));
                        cpuY += (ball.y - (cpuY + paddleHeight / 2)) * 0.075;
                        cpuY = Math.max(0, Math.min(canvas.height - paddleHeight, cpuY));
                        ball.x += ball.dx;
                        ball.y += ball.dy;
                        if (ball.y < 7 || ball.y > canvas.height - 7) ball.dy *= -1;
                        if (ball.dx < 0 && ball.x <= 25 && ball.x >= 15 &&
                            ball.y >= playerY - 7 && ball.y <= playerY + paddleHeight + 7) {
                            ball.dx = Math.abs(ball.dx) * 1.04;
                            ball.dy += (ball.y - (playerY + paddleHeight / 2)) * 0.045;
                        }
                        if (ball.dx > 0 && ball.x >= canvas.width - 25 && ball.x <= canvas.width - 15 &&
                            ball.y >= cpuY - 7 && ball.y <= cpuY + paddleHeight + 7) {
                            ball.dx = -Math.abs(ball.dx) * 1.04;
                            ball.dy += (ball.y - (cpuY + paddleHeight / 2)) * 0.035;
                        }
                        if (ball.x < -8) {
                            cpuScore++;
                            resetBall(1);
                        } else if (ball.x > canvas.width + 8) {
                            playerScore++;
                            resetBall(-1);
                        }
                        if (playerScore >= 5 || cpuScore >= 5) {
                            done = true;
                            if (playerScore > cpuScore) recordBest(playerScore - cpuScore);
                            setStatus(playerScore > cpuScore ? "You win! · Restart for another match." : "Jupiter wins · Restart for a rematch.");
                        } else {
                            setStatus("You " + playerScore + " · Jupiter " + cpuScore);
                        }
                        paint();
                    }
                    raf = requestAnimationFrame(frame);
                };
                const onKey = event => {
                    const key = event.key.toLowerCase();
                    if (["arrowup", "arrowdown", "w", "s"].includes(key)) {
                        event.preventDefault();
                        if (key === "arrowup" || key === "w") keys.up = event.type !== "keyup";
                        if (key === "arrowdown" || key === "s") keys.down = event.type !== "keyup";
                    }
                };
                canvas.addEventListener("pointermove", event => {
                    const rect = canvas.getBoundingClientRect();
                    playerY = (event.clientY - rect.top) * canvas.height / rect.height - paddleHeight / 2;
                });
                addAction(actions, "Restart match", restart);
                document.addEventListener("keydown", onKey);
                document.addEventListener("keyup", onKey);
                restart();
                raf = requestAnimationFrame(frame);
                return () => {
                    cancelAnimationFrame(raf);
                    document.removeEventListener("keydown", onKey);
                    document.removeEventListener("keyup", onKey);
                };
            }
        },
        tetris: {
            title: "Jupiter Blocks",
            instructions: "Use ← and → to move, ↑ to rotate, ↓ to fall faster, and Space to drop. Clear rows to score.",
            bestLabel: "Rows cleared",
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const canvas = addCanvas(root, 240, 440, "Jupiter Blocks game board");
                const ctx = canvas.getContext("2d");
                const cols = 10, rows = 20, size = 22;
                const shapes = [
                    [[1,1,1,1]], [[1,1],[1,1]], [[0,1,0],[1,1,1]],
                    [[1,0,0],[1,1,1]], [[0,0,1],[1,1,1]], [[0,1,1],[1,1,0]], [[1,1,0],[0,1,1]]
                ];
                const colors = ["#38bdf8", "#facc15", "#c084fc", "#fb923c", "#60a5fa", "#4ade80", "#fb7185"];
                let board, piece, score, over, timer;
                const spawn = () => {
                    const shapeIndex = Math.floor(Math.random() * shapes.length);
                    piece = { shape: shapes[shapeIndex].map(row => [...row]), color: colors[shapeIndex], x: 3, y: 0 };
                    if (collides(piece.x, piece.y, piece.shape)) over = true;
                };
                const collides = (x, y, shape) => shape.some((row, dy) => row.some((cell, dx) => cell && (x + dx < 0 || x + dx >= cols || y + dy >= rows || (y + dy >= 0 && board[y + dy][x + dx]))));
                const draw = () => {
                    ctx.fillStyle = "#101c2b"; ctx.fillRect(0, 0, canvas.width, canvas.height);
                    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
                        const color = board[y][x];
                        if (color) { ctx.fillStyle = color; ctx.fillRect(x * size + 1, y * size + 1, size - 2, size - 2); }
                    }
                    if (piece) piece.shape.forEach((row, dy) => row.forEach((cell, dx) => {
                        if (cell) { ctx.fillStyle = piece.color; ctx.fillRect((piece.x + dx) * size + 1, (piece.y + dy) * size + 1, size - 2, size - 2); }
                    }));
                    if (over) recordBest(score);
                    setStatus(`Rows: ${score}${over ? " · Game over. Start a new game to play again." : ""}`);
                };
                const lock = () => {
                    piece.shape.forEach((row, dy) => row.forEach((cell, dx) => { if (cell && piece.y + dy >= 0) board[piece.y + dy][piece.x + dx] = piece.color; }));
                    const before = board.length;
                    board = board.filter(row => row.some(cell => !cell));
                    score += before - board.length;
                    while (board.length < rows) board.unshift(Array(cols).fill(""));
                    spawn();
                };
                const tick = () => {
                    if (!over) {
                        if (!collides(piece.x, piece.y + 1, piece.shape)) piece.y++;
                        else lock();
                        draw();
                    }
                };
                const restart = () => { board = Array.from({ length: rows }, () => Array(cols).fill("")); score = 0; over = false; spawn(); draw(); };
                const onKey = event => {
                    if (document.getElementById("gamesPage").style.display === "none" || over) return;
                    let handled = true;
                    if (event.key === "ArrowLeft" && !collides(piece.x - 1, piece.y, piece.shape)) piece.x--;
                    else if (event.key === "ArrowRight" && !collides(piece.x + 1, piece.y, piece.shape)) piece.x++;
                    else if (event.key === "ArrowDown") tick();
                    else if (event.key === "ArrowUp") {
                        const rotated = piece.shape[0].map((_, index) => piece.shape.map(row => row[index]).reverse());
                        if (!collides(piece.x, piece.y, rotated)) piece.shape = rotated;
                    } else if (event.code === "Space") {
                        while (!collides(piece.x, piece.y + 1, piece.shape)) piece.y++;
                        lock();
                    } else handled = false;
                    if (handled) { event.preventDefault(); draw(); }
                };
                addAction(actions, "New game", restart); root.prepend(actions);
                document.addEventListener("keydown", onKey); restart(); timer = setInterval(tick, 520);
                return () => { clearInterval(timer); document.removeEventListener("keydown", onKey); };
            }
        },
        wordle: {
            title: "Word Guess",
            instructions: "Guess the five-letter word in six tries. Green is correct, gold is in the word, and gray is not.",
            bestLabel: "Fewest guesses",
            lowerIsBetter: true,
            formatBest: value => `${value} guesses`,
            start(root, setStatus, recordBest) {
                const words = ["planet", "orbit", "crane", "storm", "light", "space", "comet", "lunar", "solar", "music", "brave", "pixel", "dream", "heart", "flame", "water", "cloud", "smile", "green", "track"]
                    .filter(word => word.length === 5);
                const grid = make("div", "word-grid");
                const input = make("input", "word-guess-input");
                input.maxLength = 5; input.autocomplete = "off"; input.placeholder = "Type a word"; input.setAttribute("aria-label", "Enter a five-letter guess");
                const actions = make("div", "game-actions");
                const submit = addAction(actions, "Guess", submitGuess);
                let answer, guesses, done;
                function render() {
                    grid.replaceChildren();
                    guesses.forEach(guess => [...guess].forEach((letter, index) => {
                        const tile = make("span", "word-tile " + (letter === answer[index] ? "correct" : answer.includes(letter) ? "present" : "absent"), letter.toUpperCase());
                        grid.appendChild(tile);
                    }));
                    input.disabled = done; submit.disabled = done;
                    if (!done) setStatus(`${guesses.length} of 6 guesses used.`);
                }
                function submitGuess() {
                    const guess = input.value.trim().toLowerCase();
                    if (done) return;
                    if (!words.includes(guess)) { setStatus("Use one of the five-letter words in the built-in word list."); return; }
                    guesses.push(guess); input.value = "";
                    if (guess === answer) { done = true; recordBest(guesses.length); setStatus("You got it! Start a new round to play again."); }
                    else if (guesses.length === 6) { done = true; setStatus(`The word was ${answer.toUpperCase()}. Start a new round to play again.`); }
                    render();
                }
                const restart = () => { answer = randomItem(words); guesses = []; done = false; render(); input.focus(); };
                input.addEventListener("keydown", event => { if (event.key === "Enter") submitGuess(); });
                addAction(actions, "New word", restart); root.append(grid, input, actions); restart();
                return () => {};
            }
        },
        simon: {
            title: "Simon Says",
            instructions: "Watch the sequence, then repeat it by pressing the same colored buttons in order.",
            bestLabel: "Rounds",
            start(root, setStatus, recordBest) {
                const actions = make("div", "game-actions");
                const board = make("div", "simon-board");
                const colors = ["red", "blue", "green", "yellow"];
                const buttons = colors.map(color => {
                    const button = make("button", `simon-pad ${color}`, color);
                    button.type = "button"; button.setAttribute("aria-label", `${color} button`); board.appendChild(button); return button;
                });
                root.append(board, actions);
                let sequence, position, locked, timers = [];
                const flash = index => {
                    buttons[index].classList.add("lit");
                    const timer = setTimeout(() => buttons[index].classList.remove("lit"), 330); timers.push(timer);
                };
                const showSequence = () => {
                    timers = [];
                    locked = true; position = 0; setStatus("Watch the sequence…");
                    sequence.forEach((index, step) => { const timer = setTimeout(() => { flash(index); if (step === sequence.length - 1) { const ready = setTimeout(() => { locked = false; setStatus("Your turn · Repeat the sequence."); }, 420); timers.push(ready); } }, 650 + step * 720); timers.push(timer); });
                };
                const restart = () => { timers.forEach(clearTimeout); timers = []; sequence = [Math.floor(Math.random() * 4)]; locked = true; showSequence(); };
                buttons.forEach((button, index) => button.addEventListener("click", () => {
                    if (locked) return;
                    flash(index);
                    if (sequence[position] !== index) { locked = true; recordBest(sequence.length - 1); setStatus(`Wrong button · You reached round ${sequence.length - 1}. Start again to retry.`); return; }
                    position++;
                    if (position === sequence.length) { locked = true; recordBest(sequence.length); sequence.push(Math.floor(Math.random() * 4)); setStatus("Correct! Get ready for the next round…"); const timer = setTimeout(showSequence, 650); timers.push(timer); }
                }));
                addAction(actions, "Restart", restart); restart();
                return () => timers.forEach(clearTimeout);
            }
        },
        reaction: {
            title: "Reaction Test",
            instructions: "Click Start, wait for the panel to turn green, then click as fast as you can.",
            bestLabel: "Fastest reaction",
            lowerIsBetter: true,
            formatBest: value => `${value} ms`,
            start(root, setStatus, recordBest) {
                const panel = make("button", "reaction-panel", "Start");
                panel.type = "button";
                panel.setAttribute("aria-label", "Reaction test. Click to start, then click when it turns green.");
                root.appendChild(panel);
                let state = "idle";
                let startedAt = 0;
                let timeout = null;
                let best = Infinity;
                const click = () => {
                    if (state === "idle" || state === "result") {
                        state = "waiting";
                        panel.className = "reaction-panel waiting";
                        panel.textContent = "Wait for green…";
                        setStatus("Wait for the color to change.");
                        timeout = setTimeout(() => {
                            state = "ready";
                            startedAt = performance.now();
                            panel.className = "reaction-panel ready";
                            panel.textContent = "CLICK!";
                            setStatus("Now!");
                        }, 1300 + Math.random() * 2700);
                    } else if (state === "waiting") {
                        clearTimeout(timeout);
                        state = "idle";
                        panel.className = "reaction-panel";
                        panel.textContent = "Too soon! Start again";
                        setStatus("False start. Wait until the panel turns green.");
                    } else if (state === "ready") {
                        const elapsed = Math.round(performance.now() - startedAt);
                        best = Math.min(best, elapsed);
                        recordBest(elapsed);
                        state = "result";
                        panel.className = "reaction-panel";
                        panel.textContent = elapsed + " ms · Play again";
                        setStatus("Reaction time: " + elapsed + " ms · Best: " + best + " ms");
                    }
                };
                panel.addEventListener("click", click);
                return () => {
                    if (timeout) clearTimeout(timeout);
                    panel.removeEventListener("click", click);
                };
            }
        }
    };

    void loadArcadeBests();

    window.jupiterGames = {
        setOfflineError,
        clearOfflineError,
        setVisible,
        showCatalog
    };
})();
