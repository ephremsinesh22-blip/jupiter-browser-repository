const SETTINGS_KEY = "jupiter-settings";

const defaultSettings = {
    theme: "jupiter",
    searchEngine: "jupiter",
    gamingMode: false,
    restoreSessionOnStartup: true,
    bookmarks: [],
    shortcuts: [
        { id: "google", title: "Google", url: "https://www.google.com" },
        { id: "bing", title: "Bing", url: "https://www.bing.com" }
    ],
    adBlockEnabled: true,
    autoSiteCompatibility: true,
    siteProtectionEnabled: true,
    adBlockAllowlist: []
};


function loadSettings() {

    try {

        const saved =
            localStorage.getItem(SETTINGS_KEY);

        if (!saved) {
            return { ...defaultSettings };
        }

        return {
            ...defaultSettings,
            ...JSON.parse(saved)
        };

    } catch (error) {

        console.error(
            "Could not load settings:",
            error
        );

        return { ...defaultSettings };
    }
}


function saveSettings(settings) {

    localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify(settings)
    );

    if (window.jupiterAPI?.setAdBlockConfig) {
        window.jupiterAPI.setAdBlockConfig({
            enabled: settings.adBlockEnabled !== false,
            autoSiteCompatibility: settings.autoSiteCompatibility !== false,
            siteProtectionEnabled: settings.siteProtectionEnabled !== false,
            allowlist: Array.isArray(settings.adBlockAllowlist) ? settings.adBlockAllowlist : []
        });
    }
    if (window.jupiterAPI?.saveBrowserPreferences) {
        window.jupiterAPI.saveBrowserPreferences(settings)
            .then(result => { if (!result?.success) console.warn("Jupiter could not save browser preferences."); })
            .catch(error => console.warn("Could not save browser preferences:", error));
    }
}


const settings = loadSettings();
settings.adBlockEnabled = settings.adBlockEnabled !== false;
settings.autoSiteCompatibility = settings.autoSiteCompatibility !== false;
settings.siteProtectionEnabled = settings.siteProtectionEnabled !== false;
settings.adBlockAllowlist = Array.isArray(settings.adBlockAllowlist)
    ? settings.adBlockAllowlist.filter(domain => typeof domain === "string").slice(0, 100)
    : [];
settings.customThemes = Array.isArray(settings.customThemes)
    ? settings.customThemes.filter(theme =>
        theme && typeof theme.id === "string" && typeof theme.name === "string" &&
        theme.colors && ["background", "text", "accent", "tabs"].every(key =>
            typeof theme.colors[key] === "string" && /^#[\da-f]{6}$/i.test(theme.colors[key])
        )
    )
    : [];

const themeColorInputs = {
    background: document.getElementById("customThemeBackground"),
    text: document.getElementById("customThemeText"),
    accent: document.getElementById("customThemeAccent"),
    tabs: document.getElementById("customThemeTabs")
};
const customThemeName = document.getElementById("customThemeName");
const saveCustomThemeButton = document.getElementById("saveCustomTheme");
const cancelCustomThemeEditButton = document.getElementById("cancelCustomThemeEdit");
const customThemeStatus = document.getElementById("customThemeStatus");
const customThemesList = document.getElementById("customThemesList");
let editingCustomThemeId = null;

const themeVariableNames = [
    "--background", "--home-background", "--text", "--muted", "--border",
    "--button", "--hover", "--input", "--tab-bar", "--tab", "--tab-text",
    "--card", "--accent"
];

function hexRgb(hex) {
    const value = /^#[\da-f]{6}$/i.test(hex) ? hex.slice(1) : "f4f6f8";
    return [0, 2, 4].map(index => parseInt(value.slice(index, index + 2), 16));
}

function rgbHex(rgb) {
    return "#" + rgb.map(channel => Math.round(channel).toString(16).padStart(2, "0")).join("");
}

function blendColors(first, second, amount) {
    const a = hexRgb(first);
    const b = hexRgb(second);
    return rgbHex(a.map((channel, index) => channel + (b[index] - channel) * amount));
}

function isDarkColor(hex) {
    const [red, green, blue] = hexRgb(hex).map(channel => channel / 255);
    const luminance = 0.2126 * red + 0.7152 * green + 0.0722 * blue;
    return luminance < 0.48;
}

function applyCustomTheme(theme) {
    const { background, text, accent, tabs } = theme.colors;
    const dark = isDarkColor(background);
    const surface = dark ? "#ffffff" : "#000000";
    const tabText = isDarkColor(tabs) ? "#f5f7fa" : "#202124";
    const variables = {
        "--background": background,
        "--home-background": blendColors(background, surface, dark ? 0.035 : 0.025),
        "--text": text,
        "--muted": blendColors(text, background, 0.42),
        "--border": blendColors(background, dark ? "#ffffff" : "#000000", 0.2),
        "--button": blendColors(background, surface, dark ? 0.1 : 0.055),
        "--hover": blendColors(background, surface, dark ? 0.17 : 0.11),
        "--input": blendColors(background, "#ffffff", dark ? 0.07 : 0.6),
        "--tab-bar": tabs,
        "--tab": blendColors(tabs, tabText, isDarkColor(tabs) ? 0.16 : 0.1),
        "--tab-text": tabText,
        "--card": blendColors(background, "#ffffff", dark ? 0.055 : 0.55),
        "--accent": accent
    };

    document.body.className = "theme-custom";
    for (const [property, value] of Object.entries(variables)) {
        document.body.style.setProperty(property, value);
    }
}


function applyTheme(theme, persist = true) {

    const customTheme = typeof theme === "string" && theme.startsWith("custom:")
        ? settings.customThemes.find(item => item.id === theme.slice("custom:".length))
        : null;
    if (customTheme) {
        applyCustomTheme(customTheme);
        document.querySelectorAll(".theme-option").forEach(option => {
            option.classList.remove("selected");
            option.setAttribute("aria-pressed", "false");
        });
        settings.theme = `custom:${customTheme.id}`;
        if (persist) saveSettings(settings);
        renderCustomThemes();
        return;
    }

    const legacyThemes = {
        google: "light",
        edge: "ocean",
        brave: "light"
    };
    const availableThemes = new Set(
        Array.from(document.querySelectorAll(".theme-option"), option => option.dataset.theme)
    );
    theme = legacyThemes[theme] || theme;
    if (!availableThemes.has(theme)) theme = "jupiter";

    for (const property of themeVariableNames) {
        document.body.style.removeProperty(property);
    }
    document.body.className =
        "theme-" + theme;

    document
        .querySelectorAll(".theme-option")
        .forEach(option => {

            option.classList.toggle(
                "selected",
                option.dataset.theme === theme
            );
            option.setAttribute("aria-pressed", String(option.dataset.theme === theme));

        });

    settings.theme = theme;

    if (persist) saveSettings(settings);
    renderCustomThemes();
}

function readCustomThemeForm() {
    return {
        name: customThemeName.value.trim(),
        colors: Object.fromEntries(
            Object.entries(themeColorInputs).map(([key, input]) => [key, input.value])
        )
    };
}

function resetCustomThemeForm() {
    editingCustomThemeId = null;
    customThemeName.value = "";
    themeColorInputs.background.value = "#f4f6f8";
    themeColorInputs.text.value = "#202124";
    themeColorInputs.accent.value = "#4f6df5";
    themeColorInputs.tabs.value = "#202124";
    saveCustomThemeButton.textContent = "Save theme";
    cancelCustomThemeEditButton.hidden = true;
}

function editCustomTheme(theme) {
    editingCustomThemeId = theme.id;
    customThemeName.value = theme.name;
    for (const [key, input] of Object.entries(themeColorInputs)) {
        input.value = theme.colors[key];
    }
    saveCustomThemeButton.textContent = "Update theme";
    cancelCustomThemeEditButton.hidden = false;
    customThemeStatus.textContent = `Editing “${theme.name}”.`;
    customThemeName.focus();
}

function renderCustomThemes() {
    customThemesList.replaceChildren();
    if (settings.customThemes.length === 0) {
        const empty = document.createElement("p");
        empty.className = "custom-themes-empty";
        empty.textContent = "Your saved themes will appear here.";
        customThemesList.appendChild(empty);
        return;
    }

    for (const theme of settings.customThemes) {
        const item = document.createElement("div");
        item.className = "custom-theme-item";
        const active = settings.theme === `custom:${theme.id}`;

        const applyButton = document.createElement("button");
        applyButton.className = "theme-option custom-theme-apply";
        applyButton.type = "button";
        applyButton.setAttribute("aria-pressed", String(active));
        applyButton.style.setProperty("--preview-surface", theme.colors.background);
        applyButton.style.setProperty("--preview-bar", theme.colors.tabs);
        applyButton.style.setProperty("--preview-accent", theme.colors.accent);
        const swatches = document.createElement("span");
        swatches.className = "theme-swatches";
        swatches.setAttribute("aria-hidden", "true");
        for (let index = 0; index < 3; index++) {
            swatches.appendChild(document.createElement("i"));
        }
        const name = document.createElement("span");
        name.className = "theme-name";
        name.textContent = theme.name;
        const selected = document.createElement("span");
        selected.className = "theme-description";
        selected.textContent = active ? "Currently applied" : "Apply this theme";
        applyButton.append(swatches, name, selected);
        applyButton.addEventListener("click", () => applyTheme(`custom:${theme.id}`));

        const actions = document.createElement("div");
        actions.className = "custom-theme-item-actions";
        const editButton = document.createElement("button");
        editButton.className = "homeButton";
        editButton.type = "button";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => editCustomTheme(theme));
        const deleteButton = document.createElement("button");
        deleteButton.className = "homeButton custom-theme-delete";
        deleteButton.type = "button";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            settings.customThemes = settings.customThemes.filter(item => item.id !== theme.id);
            if (settings.theme === `custom:${theme.id}`) applyTheme("jupiter");
            else {
                saveSettings(settings);
                renderCustomThemes();
            }
            if (editingCustomThemeId === theme.id) resetCustomThemeForm();
        });
        actions.append(editButton, deleteButton);
        item.append(applyButton, actions);
        customThemesList.appendChild(item);
    }
}

saveCustomThemeButton.addEventListener("click", () => {
    const form = readCustomThemeForm();
    if (!form.name) {
        customThemeStatus.textContent = "Enter a name for your theme.";
        customThemeName.focus();
        return;
    }
    const theme = editingCustomThemeId
        ? settings.customThemes.find(item => item.id === editingCustomThemeId)
        : { id: `${Date.now()}-${Math.random().toString(36).slice(2)}` };
    if (!theme) {
        editingCustomThemeId = null;
        customThemeStatus.textContent = "That saved theme no longer exists. Save again to create a new one.";
        return;
    }
    Object.assign(theme, form);
    if (!editingCustomThemeId) settings.customThemes.push(theme);
    resetCustomThemeForm();
    customThemeStatus.textContent = `Saved “${theme.name}”.`;
    applyTheme(`custom:${theme.id}`);
});

cancelCustomThemeEditButton.addEventListener("click", () => {
    resetCustomThemeForm();
    customThemeStatus.textContent = "Edit cancelled.";
});


function applySearchEngine(engine) {

    settings.searchEngine = engine;

    saveSettings(settings);
}


/* =========================
   THEME BUTTONS
   ========================= */

document
    .querySelectorAll(".theme-option")
    .forEach(option => {

        option.addEventListener(
            "click",
            () => {

                applyTheme(
                    option.dataset.theme
                );

            }
        );

    });


/* =========================
   SEARCH ENGINE
   ========================= */

const searchEngine =
    document.getElementById("searchEngine");
const gamingModeInput = document.getElementById("gamingMode");
const autoSiteCompatibilityInput = document.getElementById("autoSiteCompatibility");


searchEngine.addEventListener(
    "change",
    () => {

        applySearchEngine(
            searchEngine.value
        );

    }
);

gamingModeInput.checked = Boolean(settings.gamingMode);
gamingModeInput.addEventListener("change", () => {
    settings.gamingMode = gamingModeInput.checked;
    saveSettings(settings);
    window.jupiterAPI.setPerformanceMode(settings.gamingMode);
});
window.jupiterAPI.setPerformanceMode(Boolean(settings.gamingMode));

autoSiteCompatibilityInput.checked = settings.autoSiteCompatibility;
autoSiteCompatibilityInput.addEventListener("change", () => {
    settings.autoSiteCompatibility = autoSiteCompatibilityInput.checked;
    saveSettings(settings);
});


/* =========================
   INITIAL SETTINGS
   ========================= */

function initializeAppearance() {
    applyTheme(settings.theme, false);
    renderCustomThemes();
}

initializeAppearance();
searchEngine.value = settings.searchEngine;
