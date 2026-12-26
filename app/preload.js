const {
    contextBridge,
    ipcRenderer
} = require("electron");


contextBridge.exposeInMainWorld(
    "jupiterAPI",
    {
        platform: process.platform,

        getManagedUpdateStatus: async function () {
            return await ipcRenderer.invoke("managed-update-status");
        },
        onManagedUpdateReady: function (callback) {
            ipcRenderer.on("managed-update-ready", () => callback());
        },
        onManagedUpdateStatus: function (callback) {
            ipcRenderer.on("managed-update-status-changed", (_event, status) => callback(status));
        },
        checkManagedUpdates: async function () {
            return await ipcRenderer.invoke("managed-update-check");
        },
        relaunchForManagedUpdate: async function () {
            return await ipcRenderer.invoke("managed-update-relaunch");
        },

        search: async function (query, page) {

            return await ipcRenderer.invoke(
                "jupiter-search",
                query,
                page
            );
        },

        getSearchIndexStatus: async function () {
            return await ipcRenderer.invoke("search-index-status");
        },

        indexSearchSite: async function (url) {
            return await ipcRenderer.invoke("index-search-site", url);
        },

        cancelSearchIndex: function () {
            ipcRenderer.send("cancel-search-index");
        },

        onSearchIndexProgress: function (callback) {
            ipcRenderer.on("search-index-progress", (_event, progress) => callback(progress));
        },

        getAiCouncilStatus: async function () {
            return await ipcRenderer.invoke("ai-council-status");
        },

        saveAiCouncilKey: async function (key) {
            return await ipcRenderer.invoke("save-ai-council-key", key);
        },

        removeAiCouncilKey: async function () {
            return await ipcRenderer.invoke("remove-ai-council-key");
        },

        openAiProviderKeys: async function () {
            return await ipcRenderer.invoke("open-openrouter-keys");
        },

        collaborateWithAIs: async function (query, results, models) {
            return await ipcRenderer.invoke("jupiter-ai-collaboration", query, results, models);
        },

        openInEdge: async function (url) {
            return await ipcRenderer.invoke("open-in-edge", url);
        },

        getCurrentProfile: async function () {
            return await ipcRenderer.invoke("get-current-profile");
        },

        getBrowserSession: async function () {
            return await ipcRenderer.invoke("get-browser-session");
        },

        openCodeEditorFile: async function () {
            return await ipcRenderer.invoke("open-code-editor-file");
        },

        saveCodeEditorFile: async function (name, content) {
            return await ipcRenderer.invoke("save-code-editor-file", name, content);
        },

        getPythonRuntimeInfo: async function () {
            return await ipcRenderer.invoke("python-runtime-info");
        },

        getPygameRuntimeInfo: async function () {
            return await ipcRenderer.invoke("python-pygame-info");
        },

        getCodeEditorPreviewUrl: async function (html) {
            return await ipcRenderer.invoke("editor-preview-url", html);
        },

        getPersistentUiState: async function () {
            return await ipcRenderer.invoke("get-persistent-ui-state");
        },

        getBrowserPreferences: async function () {
            return await ipcRenderer.invoke("get-browser-preferences");
        },

        saveBrowserPreferences: async function (preferences) {
            return await ipcRenderer.invoke("save-browser-preferences", preferences);
        },

        savePersistentUiState: async function (state) {
            return await ipcRenderer.invoke("save-persistent-ui-state", state);
        },

        installPygame: async function (distribution) {
            return await ipcRenderer.invoke("install-pygame-ce", distribution);
        },

        getAppVersion: async function () {
            return await ipcRenderer.invoke("app-version");
        },

        runPythonScript: async function (source, usePygame = false) {
            return await ipcRenderer.invoke("run-python-script", source, Boolean(usePygame));
        },

        getNativeCompilerInfo: async function () {
            return await ipcRenderer.invoke("native-compiler-info");
        },

        runNativeProgram: async function (language, source) {
            return await ipcRenderer.invoke("run-native-program", language, source);
        },

        stopNativeProgram: async function () {
            return await ipcRenderer.invoke("stop-native-program");
        },

        onNativeRunEvent: function (callback) {
            ipcRenderer.on("native-run-event", (_event, data) => callback(data));
        },

        stopPythonScript: async function () {
            return await ipcRenderer.invoke("stop-python-script");
        },

        onPythonRunEvent: function (callback) {
            ipcRenderer.on("python-run-event", (_event, data) => callback(data));
        },

        saveBrowserSession: async function (session) {
            return await ipcRenderer.invoke("save-browser-session", session);
        },

        switchProfile: function () {
            ipcRenderer.send("switch-profile");
        },

        selectRomEmulator: async function (system) {
            return await ipcRenderer.invoke("select-rom-emulator", system);
        },

        getEmulatorManagerState: async function () {
            return await ipcRenderer.invoke("emulator-manager-state");
        },

        openEmulatorDownloads: async function (system) {
            return await ipcRenderer.invoke("open-emulator-downloads", system);
        },

        openBundledEmulator: async function (system) {
            return await ipcRenderer.invoke("open-bundled-emulator", system);
        },

        openRomEmulatorSetup: async function (system, emulatorPath) {
            return await ipcRenderer.invoke("open-rom-emulator-setup", system, emulatorPath);
        },

        selectPs3Firmware: async function () {
            return await ipcRenderer.invoke("select-ps3-firmware");
        },

        openEmulatorLicenses: async function () {
            return await ipcRenderer.invoke("open-emulator-licenses");
        },

        installEmulatorArchive: async function (system) {
            return await ipcRenderer.invoke("install-emulator-archive", system);
        },

        removeManagedEmulator: async function (system) {
            return await ipcRenderer.invoke("remove-managed-emulator", system);
        },

        selectRomFile: async function (system) {
            return await ipcRenderer.invoke("select-rom-file", system);
        },

        launchRom: async function (system, emulatorPath, romPath) {
            return await ipcRenderer.invoke("launch-rom", system, emulatorPath, romPath);
        },

        getRomPlayerUrl: async function () {
            return await ipcRenderer.invoke("rom-player-url");
        },

        setRomPlayerActive: function (active) {
            ipcRenderer.send("rom-player-active", Boolean(active));
        },

        prepareRomForPlayback: async function (system, romPath) {
            return await ipcRenderer.invoke("prepare-rom-for-playback", system, romPath);
        },

        selectPlaystationBios: async function () {
            return await ipcRenderer.invoke("select-playstation-bios");
        },

        findPlaystationBios: async function () {
            return await ipcRenderer.invoke("find-playstation-bios");
        },

        preparePlaystationBios: async function (biosPath) {
            return await ipcRenderer.invoke("prepare-playstation-bios", biosPath);
        },

        getBundledHomebrewGames: async function () {
            return await ipcRenderer.invoke("bundled-homebrew-games");
        },

        openHomebrewCredits: async function () {
            return await ipcRenderer.invoke("open-homebrew-credits");
        },

        onShortcut: function (callback) {
            ipcRenderer.on("browser-shortcut", (_event, shortcut) => callback(shortcut));
        },

        onNewTabRequest: function (callback) {
            ipcRenderer.on("new-tab-request", (_event, url) => callback(url));
        },

        controlWebTab: function (command) {
            ipcRenderer.send("web-tab-control", command);
        },

        setPerformanceMode: function (enabled) {
            ipcRenderer.send("set-performance-mode", Boolean(enabled));
        },

        setAdBlockConfig: function (config) {
            ipcRenderer.send("set-adblock-config", {
                enabled: config?.enabled !== false,
                autoSiteCompatibility: config?.autoSiteCompatibility !== false,
                siteProtectionEnabled: config?.siteProtectionEnabled !== false,
                allowlist: Array.isArray(config?.allowlist) ? config.allowlist : []
            });
        },

        getSiteProtectionStatus: async function () {
            return await ipcRenderer.invoke("site-protection-status");
        },

        refreshSiteProtection: async function () {
            return await ipcRenderer.invoke("refresh-site-protection");
        },

        onSiteProtectionStatus: function (callback) {
            ipcRenderer.on("site-protection-status", (_event, status) => callback(status));
        },

        onWebTabEvent: function (callback) {
            ipcRenderer.on("web-tab-event", (_event, data) => callback(data));
        },

        onTrackerActivity: function (callback) {
            ipcRenderer.on("tracker-activity", (_event, data) => callback(data));
        },

        onDownloadUpdate: function (callback) {
            ipcRenderer.on("download-update", (_event, data) => callback(data));
        },

        downloadAction: async function (id, action, filePath) {
            return await ipcRenderer.invoke("download-action", id, action, filePath);
        },

        getAppearanceSettings: async function () {
            return await ipcRenderer.invoke("get-appearance-settings");
        },

        saveAppearanceSettings: async function (appearance) {
            return await ipcRenderer.invoke("save-appearance-settings", appearance);
        },

        getProfileBookmarks: async function () {
            return await ipcRenderer.invoke("get-profile-bookmarks");
        },

        saveProfileBookmarks: async function (bookmarks) {
            return await ipcRenderer.invoke("save-profile-bookmarks", bookmarks);
        },

        getArcadePersonalBests: async function () {
            return await ipcRenderer.invoke("get-arcade-personal-bests");
        },

        recordArcadePersonalBest: async function (id, score, lowerIsBetter) {
            return await ipcRenderer.invoke("record-arcade-personal-best", id, score, lowerIsBetter);
        }

    }
);
