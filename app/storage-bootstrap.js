(() => {
    "use strict";

    const scripts = ["settings.js", "games.js", "renderer.js"];
    const maxStateBytes = 8 * 1024 * 1024;
    let saveTimer = null;
    let savePromise = Promise.resolve();

    function snapshotStorage() {
        const state = {};
        for (let index = 0; index < localStorage.length; index += 1) {
            const key = localStorage.key(index);
            if (key === null) continue;
            state[key] = localStorage.getItem(key);
        }
        return state;
    }

    function queueSave(delay = 400) {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
            const state = snapshotStorage();
            const serialized = JSON.stringify(state);
            if (new Blob([serialized]).size > maxStateBytes) {
                console.warn("Jupiter UI state is too large to back up.");
                return;
            }
            savePromise = savePromise.catch(() => {}).then(() => window.jupiterAPI.savePersistentUiState(state));
        }, delay);
    }

    function monitorStorage() {
        const methods = ["setItem", "removeItem", "clear"];
        for (const name of methods) {
            const original = Storage.prototype[name];
            Storage.prototype[name] = function (...args) {
                const result = original.apply(this, args);
                if (this === localStorage) queueSave();
                return result;
            };
        }
        window.addEventListener("pagehide", () => {
            clearTimeout(saveTimer);
            const state = snapshotStorage();
            const serialized = JSON.stringify(state);
            if (new Blob([serialized]).size <= maxStateBytes) {
                savePromise = savePromise.catch(() => {}).then(() => window.jupiterAPI.savePersistentUiState(state));
            }
        });
    }

    function loadScripts() {
        let chain = Promise.resolve();
        for (const source of scripts) {
            chain = chain.then(() => new Promise((resolve, reject) => {
                const script = document.createElement("script");
                script.src = source;
                script.onload = resolve;
                script.onerror = () => reject(new Error(`Could not load ${source}.`));
                document.body.append(script);
            }));
        }
        chain.catch(error => console.error("Jupiter could not finish loading its interface:", error));
    }

    Promise.allSettled([
        window.jupiterAPI.getPersistentUiState(),
        window.jupiterAPI.getBrowserPreferences(),
        window.jupiterAPI.getAppearanceSettings()
    ]).then(([uiResult, preferencesResult, appearanceResult]) => {
        const result = uiResult.status === "fulfilled" ? uiResult.value : null;
        const preferences = preferencesResult.status === "fulfilled" ? preferencesResult.value : null;
        const appearance = appearanceResult.status === "fulfilled" ? appearanceResult.value : null;
        if (result?.exists && result.state && Object.keys(result.state).length) {
            localStorage.clear();
            for (const [key, value] of Object.entries(result.state)) {
                if (typeof key === "string" && typeof value === "string") localStorage.setItem(key, value);
            }
        }
        if (preferences) {
            localStorage.setItem("jupiter-settings", JSON.stringify(preferences));
        } else if (preferencesResult.status === "fulfilled") {
            let previous = null;
            try { previous = JSON.parse(localStorage.getItem("jupiter-settings")); } catch {}
            if (previous || appearance) {
                const migrated = { ...(previous || {}) };
                if (appearance && (!migrated.theme || migrated.theme === "jupiter")) {
                    migrated.theme = appearance.theme || migrated.theme;
                    if (Array.isArray(appearance.customThemes)) migrated.customThemes = appearance.customThemes;
                }
                localStorage.setItem("jupiter-settings", JSON.stringify(migrated));
                void window.jupiterAPI.saveBrowserPreferences(migrated).catch(error => console.warn("Could not migrate browser preferences:", error));
            }
        }
        monitorStorage();
        loadScripts();
    }).catch(error => {
        console.warn("Jupiter could not restore saved interface state:", error);
        monitorStorage();
        loadScripts();
    });
})();
