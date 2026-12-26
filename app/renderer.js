// Jupiter Browser renderer: remote pages live in main-process WebContentsViews.
const addressBar = document.getElementById("addressBar");
const browserContainer = document.getElementById("browserContainer");
const homePage = document.getElementById("homePage");
const codeEditorPage = document.getElementById("codeEditorPage");
const jupiterEasterPage = document.getElementById("jupiterEasterPage");
const pageError = document.getElementById("pageError");
const gamesPage = document.getElementById("gamesPage");
const jupiterSearchPage = document.getElementById("jupiterSearchPage");
const settingsPage = document.getElementById("settingsPage");
const downloadsPage = document.getElementById("downloadsPage");
const tabsContainer = document.getElementById("tabs");
const backButton = document.getElementById("backButton");
const forwardButton = document.getElementById("forwardButton");
const reloadButton = document.getElementById("reloadButton");
const settingsButton = document.getElementById("settingsButton");
const restoreSessionOnStartupInput = document.getElementById("restoreSessionOnStartup");
const profileButton = document.getElementById("profileButton");
const downloadsButton = document.getElementById("downloadsButton");
const downloadCount = document.getElementById("downloadCount");
const downloadList = document.getElementById("downloadList");
const downloadsEmpty = document.getElementById("downloadsEmpty");
const clearDownloadsButton = document.getElementById("clearDownloads");
const edgeButton = document.getElementById("edgeButton");
if (window.jupiterAPI.platform !== "win32") {
    edgeButton.textContent = "System";
    edgeButton.title = "Open this page in your system browser";
    edgeButton.setAttribute("aria-label", "Open this page in your system browser");
}
const gamesButton = document.getElementById("gamesButton");
const codeEditorButton = document.getElementById("codeEditorButton");
const openGamesButton = document.getElementById("openGamesButton");
const openCodeEditorButton = document.getElementById("openCodeEditorButton");
const codeEditorFilename = document.getElementById("codeEditorFilename");
const codeEditorLanguage = document.getElementById("codeEditorLanguage");
const codeEditorSource = document.getElementById("codeEditorSource");
const codeEditorPreview = document.getElementById("codeEditorPreview");
const codeEditorTextOutput = document.getElementById("codeEditorTextOutput");
const codeEditorJsonOutput = document.getElementById("codeEditorJsonOutput");
const codeEditorStatus = document.getElementById("codeEditorStatus");
const codeEditorOpenButton = document.getElementById("codeEditorOpen");
const codeEditorSaveButton = document.getElementById("codeEditorSave");
const codeEditorRunButton = document.getElementById("codeEditorRun");
const codeEditorResetStarterButton = document.getElementById("codeEditorResetStarter");
const codeEditorInstallPygameButton = document.getElementById("codeEditorInstallPygame");
const codeEditorInstallClassicPygameButton = document.getElementById("codeEditorInstallClassicPygame");
const codeEditorOutputMode = document.getElementById("codeEditorOutputMode");
const aboutVersionText = document.getElementById("aboutVersionText");
const cosmicModeButton = document.getElementById("cosmicModeButton");
const moonFactButton = document.getElementById("moonFactButton");
const easterEggMessage = document.getElementById("easterEggMessage");
const pageErrorTitle = document.getElementById("pageErrorTitle");
const pageErrorMessage = document.getElementById("pageErrorMessage");
const pageErrorHost = document.getElementById("pageErrorHost");
const pageErrorCode = document.getElementById("pageErrorCode");
const pageErrorIcon = document.getElementById("pageErrorIcon");
const pageErrorSteps = document.getElementById("pageErrorSteps");
const retryPageErrorButton = document.getElementById("retryPageError");
const playGamesWhileWaitingButton = document.getElementById("playGamesWhileWaiting");
const romSystemSelect = document.getElementById("romSystem");
const romLauncherDescription = document.getElementById("romLauncherDescription");
const homebrewGameSelect = document.getElementById("homebrewGameSelect");
const openHomebrewCreditsButton = document.getElementById("openHomebrewCredits");
const romEmulatorLabel = document.getElementById("romEmulatorLabel");
const romEmulatorPathInput = document.getElementById("romEmulatorPath");
const chooseRomEmulatorButton = document.getElementById("chooseRomEmulator");
const optionalEmulatorManager = document.getElementById("optionalEmulatorManager");
const openSwitchSetupButton = document.getElementById("openSwitchSetup");
const openPs2SetupButton = document.getElementById("openPs2Setup");
const openPs3SetupButton = document.getElementById("openPs3Setup");
const openXboxSetupButton = document.getElementById("openXboxSetup");
const openPs3FirmwareFolderButton = document.getElementById("openPs3FirmwareFolder");
const getEmulatorButton = document.getElementById("getEmulator");
const installEmulatorArchiveButton = document.getElementById("installEmulatorArchive");
const removeManagedEmulatorButton = document.getElementById("removeManagedEmulator");
const openEmulatorLicensesButton = document.getElementById("openEmulatorLicenses");
const chooseRomFileButton = document.getElementById("chooseRomFile");
const psxBiosLabel = document.getElementById("psxBiosLabel");
const psxBiosPathInput = document.getElementById("psxBiosPath");
const choosePsxBiosButton = document.getElementById("choosePsxBios");
let selectedPs3FirmwareName = localStorage.getItem("jupiterPs3FirmwareName") || "";
const launchRomButton = document.getElementById("launchRom");
const romEmulatorPrompt = document.getElementById("romEmulatorPrompt");
const romLauncherNote = document.getElementById("romLauncherNote");
const closeRomPlayerButton = document.getElementById("closeRomPlayer");
const romLauncherStatus = document.getElementById("romLauncherStatus");
const romPlayerWrap = document.getElementById("romPlayerWrap");
const romPlayerFrame = document.getElementById("romPlayerFrame");
let romPlayerStatusReceived = false;
let romPlayerStatusTimer = null;
const bookmarkCurrentButton = document.getElementById("bookmarkCurrentButton");
const bookmarkItems = document.getElementById("bookmarkItems");
const addBookmarkButton = document.getElementById("addBookmarkButton");
const quickLinks = document.getElementById("quickLinks");
const addShortcutButton = document.getElementById("addShortcutButton");
const linkDialog = document.getElementById("linkDialog");
const linkForm = document.getElementById("linkForm");
const linkDialogHeading = document.getElementById("linkDialogHeading");
const linkTitleInput = document.getElementById("linkTitleInput");
const linkUrlInput = document.getElementById("linkUrlInput");
const linkDialogStatus = document.getElementById("linkDialogStatus");
const deleteLinkButton = document.getElementById("deleteLinkButton");
const cancelLinkButton = document.getElementById("cancelLinkButton");
const adBlockButton = document.getElementById("adBlockButton");
const trackerActivityButton = document.getElementById("trackerActivityButton");
const trackerActivityCount = document.getElementById("trackerActivityCount");
const trackerActivityDialog = document.getElementById("trackerActivityDialog");
const trackerActivitySummary = document.getElementById("trackerActivitySummary");
const trackerActivityEmpty = document.getElementById("trackerActivityEmpty");
const trackerActivityList = document.getElementById("trackerActivityList");
const siteCompatibilityButton = document.getElementById("siteCompatibilityButton");
const adBlockEnabledInput = document.getElementById("adBlockEnabled");
const siteProtectionEnabledInput = document.getElementById("siteProtectionEnabled");
const siteProtectionStatusText = document.getElementById("siteProtectionStatus");
const refreshSiteProtectionButton = document.getElementById("refreshSiteProtection");
const adBlockAllowlistForm = document.getElementById("adBlockAllowlistForm");
const allowSiteInput = document.getElementById("allowSiteInput");
const allowCurrentSiteButton = document.getElementById("allowCurrentSiteButton");
const adBlockAllowlistList = document.getElementById("adBlockAllowlist");
const homeSearch = document.getElementById("homeSearch");
const homeSearchButton = document.getElementById("homeSearchButton");
const searchInput = document.getElementById("jupiterSearchInput");
const searchButton = document.getElementById("jupiterSearchButton");
const searchStatus = document.getElementById("searchStatus");
const searchResults = document.getElementById("searchResults");
const searchCouncilJumpButton = document.getElementById("searchCouncilJump");
const aiCouncilPanel = document.getElementById("aiCouncilPanel");
const searchPagination = document.getElementById("searchPagination");
const previousSearchPage = document.getElementById("previousSearchPage");
const nextSearchPage = document.getElementById("nextSearchPage");
const searchPageNumber = document.getElementById("searchPageNumber");
const indexSiteForm = document.getElementById("indexSiteForm");
const indexSeedUrl = document.getElementById("indexSeedUrl");
const indexSiteButton = document.getElementById("indexSiteButton");
const cancelIndexButton = document.getElementById("cancelIndexButton");
const indexProgress = document.getElementById("indexProgress");
const indexStatus = document.getElementById("indexStatus");
const aiCouncilStatus = document.getElementById("aiCouncilStatus");
const aiModelList = document.getElementById("aiModelList");
const aiSetupHelp = document.getElementById("aiSetupHelp");
const refreshAiModelsButton = document.getElementById("refreshAiModels");
const aiCouncilKeyInput = document.getElementById("aiCouncilKey");
const saveAiCouncilKeyButton = document.getElementById("saveAiCouncilKey");
const removeAiCouncilKeyButton = document.getElementById("removeAiCouncilKey");
const aiModelSearch = document.getElementById("aiModelSearch");
const aiShowPaidModels = document.getElementById("aiShowPaidModels");
const runAiCouncilButton = document.getElementById("runAiCouncil");
const aiConsensus = document.getElementById("aiConsensus");
const aiSynthesis = document.getElementById("aiSynthesis");
const aiResponses = document.getElementById("aiResponses");
const AI_MODEL_SELECTION_KEY = "jupiter-ai-cloud-models";
const MIN_AI_COUNCIL_MODELS = 4;
const MAX_AI_COUNCIL_MODELS = 6;
const ROM_EMULATOR_PATHS_KEY = "jupiter-rom-emulator-paths";
const DOWNLOAD_HISTORY_KEY = "jupiter-download-history";
const CODE_EDITOR_DRAFT_KEY = "jupiter-code-editor-draft";
const BUILTIN_ROM_SYSTEMS = new Set(["gb", "gbc", "gba", "ds", "psx"]);
if (window.jupiterAPI.platform !== "win32") {
    for (const option of [...romSystemSelect.options]) {
        if (!BUILTIN_ROM_SYSTEMS.has(option.value) && !option.disabled) option.remove();
    }
    romLauncherDescription.textContent = "Jupiter includes homebrew games for Game Boy, Game Boy Color, and Game Boy Advance. You can also play your own Game Boy, Game Boy Color, Game Boy Advance, Nintendo DS, and PlayStation 1 game files. PlayStation 1 emulation is built in; game files are not included.";
}
const EXTERNAL_EMULATOR_SYSTEMS = new Set(["ps2", "ps3", "ps4", "ps5", "xbox360"]);
let selectedPsxBiosFile = "";
let selectedPsxBiosName = "";
let selectedRomFile = null;
let selectedRomFileName = "";
let selectedRomDisplayName = "";
let bundledHomebrewGames = [];
let profileBookmarksLoaded = false;

function normalizeSavedLink(entry) {
    if (!entry || typeof entry !== "object") return null;
    const url = safeSavedUrl(entry.url);
    const title = String(entry.title || "").trim().slice(0, 60);
    if (!url || !title) return null;
    return {
        id: String(entry.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`).slice(0, 100),
        title,
        url
    };
}

function safeSavedUrl(raw) {
    const input = String(raw || "").trim();
    if (!input) return "";
    try {
        const parsed = new URL(/^https?:\/\//i.test(input) ? input : `https://${input}`);
        if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) return "";
        return parsed.href.slice(0, 2048);
    } catch {
        return "";
    }
}

function describePageLoadError(error) {
    const code = Number(error?.errorCode);
    const detail = String(error?.message || "");
    const match = detail.match(/ERR_[A-Z0-9_]+/i);
    let host = "";
    try { host = new URL(error?.url).hostname; } catch {}
    const byName = {
        ERR_FAILED: {
            type: "filtering", icon: "↻", title: "The page stopped before it finished",
            message: "ERR_FAILED is a general Chromium error. Jupiter’s content blocker can sometimes interrupt a resource a site needs, but this code alone can’t confirm that.",
            steps: settings.adBlockEnabled === false
                ? ["Jupiter’s ad and tracker blocker is already off, so it is unlikely to be the cause.", "Try again, then check whether the site or your network is temporarily unavailable."]
                : settings.adBlockAllowlist.some(domain => host === domain || host.endsWith(`.${domain}`))
                    ? ["Jupiter already bypasses ad and tracker blocking for this site.", "Try again. If it still fails, the site, network, proxy, or security software may be stopping the request."]
                    : ["Use Fix in the toolbar to retry with this site’s ad and tracker blocking bypassed.", "If it still fails, turn off ad and tracker blocking in Settings temporarily and try again. Turn it back on afterward."]
        },
        ERR_BLOCKED_BY_CLIENT: { type: "filtering", icon: "⊘", title: "Jupiter blocked part of this page", message: "A browser content filter blocked a request the page attempted to make.", steps: ["Use Fix in the toolbar to allow this site and reload it.", "If the page still fails, check the site’s address and try again."] },
        ERR_NAME_NOT_RESOLVED: { type: "address", icon: "⌕", title: "Jupiter couldn’t find this website", message: "The network’s DNS service could not find an address for this hostname.", steps: ["Check the spelling of the website address.", "Reconnect to the network and try again.", "If other sites work, the site’s DNS may be temporarily unavailable."] },
        ERR_NAME_RESOLUTION_FAILED: { type: "address", icon: "⌕", title: "The website address couldn’t be resolved", message: "The DNS lookup did not complete successfully.", steps: ["Check the address, then try again.", "If other sites work, wait a little and retry while the site’s DNS recovers."] },
        ERR_INTERNET_DISCONNECTED: { type: "connection", icon: "⌁", title: "Jupiter is offline", message: "Chromium reports that this device has no active internet connection.", steps: ["Reconnect Wi-Fi or Ethernet.", "When the connection is back, select Try again."] },
        ERR_TIMED_OUT: { type: "connection", icon: "◷", title: "The connection timed out", message: "The site did not respond before Chromium’s connection timer expired.", steps: ["Wait a moment and try again.", "If it keeps timing out, check your connection or see whether the site is having an outage."] },
        ERR_CONNECTION_TIMED_OUT: { type: "connection", icon: "◷", title: "The website took too long to respond", message: "Jupiter could not establish a connection before the timeout.", steps: ["Try again in a moment.", "If other websites work, the site may be busy or unavailable."] },
        ERR_CONNECTION_RESET: { type: "connection", icon: "↯", title: "The connection was reset", message: "The site or a network device closed the connection unexpectedly.", steps: ["Try again once.", "If it repeats, check VPN, proxy, firewall, and security software settings.", "If only this site is affected, its server may be resetting connections."] },
        ERR_CONNECTION_CLOSED: { type: "connection", icon: "↯", title: "The website closed the connection", message: "The connection ended before the page could be received.", steps: ["Try again.", "If it repeats, check your network or try again later when the site may be available."] },
        ERR_CONNECTION_ABORTED: { type: "connection", icon: "↯", title: "The connection was interrupted", message: "The connection stopped before the page finished loading.", steps: ["Try again.", "If it repeats, check your connection, VPN, proxy, firewall, or security software."] },
        ERR_CONNECTION_REFUSED: { type: "connection", icon: "⊘", title: "The website refused the connection", message: "The server was reached, but it refused to accept a connection.", steps: ["Check that the address is correct.", "Try again later; the site may be offline or refusing connections from this network."] },
        ERR_CONNECTION_FAILED: { type: "connection", icon: "⊘", title: "Jupiter couldn’t connect to the website", message: "Chromium could not establish a connection to the site.", steps: ["Try again.", "Check network, VPN, proxy, firewall, or security software settings."] },
        ERR_ADDRESS_UNREACHABLE: { type: "address", icon: "⌖", title: "The website’s address is unreachable", message: "The network could not route a connection to the website’s address.", steps: ["Check your internet connection.", "If you use a VPN or proxy, reconnect it or check its settings.", "Try again later in case the route or site is temporarily down."] },
        ERR_PROXY_CONNECTION_FAILED: { type: "proxy", icon: "⇄", title: "Jupiter couldn’t connect through the proxy", message: "Chromium could not establish a connection to the configured proxy server.", steps: ["Check whether a VPN or proxy is enabled.", "Review the Windows proxy settings and the proxy or VPN app status.", "Try again after the proxy becomes available."] },
        ERR_TUNNEL_CONNECTION_FAILED: { type: "proxy", icon: "⇄", title: "The secure proxy tunnel failed", message: "The proxy could not create a tunnel to the website.", steps: ["Check the VPN or proxy connection.", "If the proxy is optional, disable it in Windows settings and retry.", "Try again when the proxy service is available."] },
        ERR_SSL_PROTOCOL_ERROR: { type: "security", icon: "◇", title: "The secure connection failed", message: "Jupiter and the website could not complete a secure TLS connection.", steps: ["Check your device’s date and time.", "Try again later in case the website’s security configuration is temporarily broken.", "If you use a proxy or security filter, check whether it is intercepting secure connections."] },
        ERR_SSL_VERSION_OR_CIPHER_MISMATCH: { type: "security", icon: "◇", title: "The website’s security settings are incompatible", message: "The site and browser could not agree on a secure protocol or cipher.", steps: ["Check that the website address is correct.", "Try again later; the site may need to update its security configuration."] },
        ERR_CERT_COMMON_NAME_INVALID: { type: "security", icon: "◇", title: "The certificate doesn’t match this website", message: "The certificate presented by the site is for a different hostname. Don’t enter passwords or payment details on this page.", steps: ["Check the address for a typo.", "Try again later. Do not bypass this warning unless you can verify the site’s identity through a trusted source."] },
        ERR_CERT_DATE_INVALID: { type: "security", icon: "◷", title: "The website’s certificate is expired or not yet valid", message: "Jupiter could not verify the certificate’s validity dates.", steps: ["Check your device’s date and time.", "If they are correct, wait for the website owner to renew or correct its certificate."] },
        ERR_CERT_AUTHORITY_INVALID: { type: "security", icon: "◇", title: "The website’s certificate isn’t trusted", message: "Jupiter could not verify that the certificate was issued by a trusted authority.", steps: ["Check the address carefully.", "If this affects many unrelated websites, check whether a proxy, VPN, antivirus, or security product is intercepting HTTPS.", "Don’t enter sensitive information until the certificate can be verified."] },
        ERR_CERT_REVOKED: { type: "security", icon: "◇", title: "The website’s certificate was revoked", message: "The certificate authority has withdrawn this certificate.", steps: ["Do not continue or enter sensitive information.", "Contact the website owner or try again after they replace the certificate."] },
        ERR_TOO_MANY_REDIRECTS: { type: "redirect", icon: "⤴", title: "The website redirected too many times", message: "The page is stuck in a redirect loop, sometimes because the website’s sign-in or cookie state is stale.", steps: ["Try again once.", "If it continues, sign out of the website and sign in again, or try the page in a fresh Jupiter profile."] },
        ERR_EMPTY_RESPONSE: { type: "connection", icon: "∅", title: "The website sent no page data", message: "The connection ended without the site returning a response body.", steps: ["Try again.", "If it repeats, the site may be unavailable or closing connections before sending a page."] },
        ERR_INVALID_RESPONSE: { type: "connection", icon: "!", title: "The website returned an invalid response", message: "Chromium received data that could not be interpreted as a valid page response.", steps: ["Check the address and try again.", "If it repeats, the site or a proxy between you and the site may be returning malformed data."] },
        ERR_NETWORK_CHANGED: { type: "connection", icon: "↯", title: "The network changed during loading", message: "The internet connection or network route changed while this page was loading.", steps: ["Wait for Wi-Fi, Ethernet, VPN, or proxy to reconnect.", "Select Try again once the network is stable."] }
    };
    const codeNames = {
        [-2]: "ERR_FAILED", [-20]: "ERR_BLOCKED_BY_CLIENT", [-21]: "ERR_NETWORK_CHANGED", [-100]: "ERR_CONNECTION_CLOSED",
        [-101]: "ERR_CONNECTION_RESET", [-102]: "ERR_CONNECTION_REFUSED", [-103]: "ERR_CONNECTION_ABORTED", [-104]: "ERR_CONNECTION_FAILED",
        [-105]: "ERR_NAME_NOT_RESOLVED", [-106]: "ERR_INTERNET_DISCONNECTED", [-107]: "ERR_SSL_PROTOCOL_ERROR", [-109]: "ERR_ADDRESS_UNREACHABLE",
        [-111]: "ERR_TUNNEL_CONNECTION_FAILED", [-113]: "ERR_SSL_VERSION_OR_CIPHER_MISMATCH", [-118]: "ERR_CONNECTION_TIMED_OUT", [-130]: "ERR_PROXY_CONNECTION_FAILED",
        [-137]: "ERR_NAME_RESOLUTION_FAILED", [-200]: "ERR_CERT_COMMON_NAME_INVALID", [-201]: "ERR_CERT_DATE_INVALID", [-202]: "ERR_CERT_AUTHORITY_INVALID",
        [-206]: "ERR_CERT_REVOKED", [-310]: "ERR_TOO_MANY_REDIRECTS", [-320]: "ERR_INVALID_RESPONSE", [-324]: "ERR_EMPTY_RESPONSE"
    };
    const networkCode = (match?.[0] || codeNames[code] || "").toUpperCase();
    const guide = { ...(byName[networkCode] || {
        type: "general", icon: "!", title: "This page didn’t load",
        message: "Chromium stopped loading the page, but Jupiter could not identify a more specific cause.",
        steps: ["Check the website address and try again.", "If other websites load normally, the problem may be specific to this site.", "Open Technical details and share the Chromium error code if you need help diagnosing it."]
    }) };
    const blocked = Array.isArray(error?.blockedRequests)
        ? error.blockedRequests.filter(item => item && typeof item.host === "string" && ["ad-tracker", "site-protection"].includes(item.reason)).slice(0, 8)
        : [];
    if (networkCode === "ERR_FAILED" && blocked.length) {
        const adBlockedHosts = [...new Set(blocked.filter(item => item.reason === "ad-tracker").map(item => item.host))];
        const protectionHosts = [...new Set(blocked.filter(item => item.reason === "site-protection").map(item => item.host))];
        if (adBlockedHosts.length) {
            guide.message = `Jupiter’s ad and tracker blocker stopped requests to ${adBlockedHosts.join(", ")}. This happened shortly before Chromium reported ERR_FAILED, so the blocker may be related.`;
            guide.steps = [
                "Use Fix in the toolbar to allow this website and retry.",
                "If the page still fails, temporarily turn off ad and tracker blocking in Settings and try again.",
                "If disabling the blocker fixes the page, report the blocked host so the filter can be adjusted."
            ];
        }
        if (protectionHosts.length) {
            guide.message = `Jupiter’s site protection blocked a recent request to ${protectionHosts.join(", ")}. That may have interrupted this page. Check the address carefully before changing protection settings.`;
            guide.steps = [
                "Open Technical details and confirm the website address.",
                "If you believe this was a false alarm, review Site Protection in Settings before trying again.",
                "Do not enter passwords or payment details until you are confident the address is safe."
            ];
        }
    }
    return {
        ...guide,
        host,
        networkCode,
        technical: [networkCode, Number.isFinite(code) ? `Chromium error ${code}` : ""].filter(Boolean).join(" · ") || detail || "No additional error details were provided."
    };
}

settings.bookmarks = Array.isArray(settings.bookmarks)
    ? settings.bookmarks.map(normalizeSavedLink).filter(Boolean).slice(0, 100)
    : [];
settings.shortcuts = Array.isArray(settings.shortcuts)
    ? settings.shortcuts.map(normalizeSavedLink).filter(Boolean).slice(0, 40)
    : [];

const tabs = [];
let activeTabId = null;
const trackerActivityByTab = new Map();
let searchQuery = "";
let searchPage = 1;
let searchRequestId = 0;
let aiRequestId = 0;
let availableAiModels = [];
let aiCouncilConfigured = false;
let aiCouncilReady = Promise.resolve();
let currentSearchResults = [];
let editingLink = null;
let downloadRecords = loadDownloadHistory();

function loadDownloadHistory() {
    try {
        const value = JSON.parse(localStorage.getItem(DOWNLOAD_HISTORY_KEY) || "[]");
        return Array.isArray(value) ? value.filter(entry => entry && typeof entry.id === "string" && typeof entry.filename === "string").slice(0, 100) : [];
    } catch {
        return [];
    }
}

function saveDownloadHistory() {
    downloadRecords = downloadRecords.slice(0, 100);
    localStorage.setItem(DOWNLOAD_HISTORY_KEY, JSON.stringify(downloadRecords));
    renderDownloadHistory();
}

function formatDownloadSize(bytes) {
    const value = Number(bytes) || 0;
    if (value < 1024) return `${value} B`;
    const units = ["KB", "MB", "GB", "TB"];
    let size = value / 1024;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
        size /= 1024;
        unit += 1;
    }
    return `${size.toFixed(size >= 100 ? 0 : 1)} ${units[unit]}`;
}

function downloadStatusText(entry) {
    if (entry.state === "choosing") return "Choose a save location…";
    if (entry.state === "converting") return "Converting to GIF…";
    if (entry.state === "downloading") {
        const received = formatDownloadSize(entry.receivedBytes);
        const total = Number(entry.totalBytes) || 0;
        return total > 0 ? `${received} of ${formatDownloadSize(total)}` : `${received} downloaded`;
    }
    if (entry.state === "completed") return `Complete · ${formatDownloadSize(entry.totalBytes || entry.receivedBytes)}`;
    if (entry.state === "cancelled") return "Cancelled";
    return "Download interrupted";
}

function renderDownloadHistory() {
    downloadList.replaceChildren();
    let activeCount = 0;
    for (const entry of downloadRecords) {
        const active = ["choosing", "downloading", "converting"].includes(entry.state);
        if (active) activeCount += 1;
        const row = document.createElement("article");
        row.className = "download-entry";
        const details = document.createElement("div");
        details.className = "download-entry-main";
        const name = document.createElement("span");
        name.className = "download-entry-name";
        name.textContent = entry.filename;
        const status = document.createElement("span");
        status.className = "download-entry-status";
        status.textContent = downloadStatusText(entry);
        details.append(name, status);
        const actions = document.createElement("div");
        actions.className = "download-entry-actions";
        const addAction = (label, action) => {
            const button = document.createElement("button");
            button.type = "button";
            button.textContent = label;
            button.dataset.downloadAction = action;
            button.dataset.downloadId = entry.id;
            actions.appendChild(button);
        };
        if (["choosing", "downloading"].includes(entry.state)) addAction("Cancel", "cancel");
        else if (entry.state === "completed" && entry.path) {
            addAction("Open", "open");
            addAction("Show in folder", "show");
        }
        row.append(details, actions);
        if (active && entry.state === "converting") {
            const progress = document.createElement("progress");
            progress.className = "download-conversion-progress";
            row.appendChild(progress);
        } else if (active && entry.state === "downloading") {
            const progress = document.createElement("progress");
            progress.max = Number(entry.totalBytes) || 1;
            progress.value = Number(entry.receivedBytes) || 0;
            row.appendChild(progress);
        }
        downloadList.appendChild(row);
    }
    downloadsEmpty.hidden = downloadRecords.length > 0;
    downloadCount.textContent = activeCount > 99 ? "99+" : String(activeCount);
    downloadCount.hidden = activeCount === 0;
}

function receiveDownloadUpdate(entry) {
    if (!entry || typeof entry.id !== "string" || typeof entry.filename !== "string") return;
    const previousIndex = downloadRecords.findIndex(item => item.id === entry.id);
    if (previousIndex >= 0) downloadRecords.splice(previousIndex, 1);
    downloadRecords.unshift({
        id: entry.id,
        filename: entry.filename,
        path: String(entry.path || ""),
        state: String(entry.state || "interrupted"),
        receivedBytes: Number(entry.receivedBytes) || 0,
        totalBytes: Number(entry.totalBytes) || 0
    });
    saveDownloadHistory();
}

function activeTab() {
    return tabs.find(tab => tab.id === activeTabId);
}

function updateTrackerActivityIndicator() {
    const tab = activeTab();
    const entries = tab ? trackerActivityByTab.get(tab.id) : null;
    const count = entries ? [...entries.values()].reduce((total, item) => total + item.count, 0) : 0;
    trackerActivityCount.textContent = count > 99 ? "99+" : String(count);
    const canReview = Boolean(tab && tab.page === "web" && safeSavedUrl(tab.url));
    trackerActivityButton.disabled = !canReview;
    trackerActivityButton.classList.toggle("has-blocked-trackers", count > 0);
    const label = count
        ? `${count} known tracker request${count === 1 ? "" : "s"} blocked on this page · View details`
        : "View known tracker requests blocked on this page";
    trackerActivityButton.title = label;
    trackerActivityButton.setAttribute("aria-label", label);
}

function renderTrackerActivityDialog() {
    const tab = activeTab();
    const entries = tab ? trackerActivityByTab.get(tab.id) : null;
    const items = entries ? [...entries.values()].sort((a, b) => b.lastSeen - a.lastSeen) : [];
    const count = items.reduce((total, item) => total + item.count, 0);
    trackerActivitySummary.textContent = count
        ? `Jupiter blocked ${count} request${count === 1 ? "" : "s"} to known ad or tracking domain${count === 1 ? "" : "s"} on this page.`
        : "Jupiter checks page requests against its built-in list of known ad and tracking domains.";
    trackerActivityEmpty.hidden = items.length > 0;
    trackerActivityList.replaceChildren(...items.slice(0, 30).map(item => {
        const row = document.createElement("li");
        const host = document.createElement("strong");
        host.textContent = item.host;
        const detail = document.createElement("span");
        detail.textContent = `Blocked ${item.count} request${item.count === 1 ? "" : "s"}`;
        row.append(host, detail);
        return row;
    }));
}

trackerActivityButton.addEventListener("click", () => {
    renderTrackerActivityDialog();
    trackerActivityDialog.showModal();
});

window.jupiterAPI.onTrackerActivity(event => {
    if (!event || typeof event.tabId !== "string" || typeof event.host !== "string") return;
    let entries = trackerActivityByTab.get(event.tabId);
    if (!entries) trackerActivityByTab.set(event.tabId, entries = new Map());
    const host = event.host.toLowerCase();
    const existing = entries.get(host) || { host, count: 0, lastSeen: 0 };
    existing.count += 1;
    existing.lastSeen = Number(event.time) || Date.now();
    entries.set(host, existing);
    while (entries.size > 30) {
        const oldestHost = [...entries.values()].sort((a, b) => a.lastSeen - b.lastSeen)[0]?.host;
        if (!oldestHost) break;
        entries.delete(oldestHost);
    }
    if (event.tabId === activeTabId) {
        updateTrackerActivityIndicator();
        if (trackerActivityDialog.open) renderTrackerActivityDialog();
    }
});

function scheduleBrowserSessionSave() {
    if (!tabs.length) return;
    const activeIndex = Math.max(0, tabs.findIndex(tab => tab.id === activeTabId));
    const snapshot = {
        activeIndex,
        tabs: tabs.slice(0, 100).map(tab => ({
            title: tab.title || "New Tab",
            url: safeSavedUrl(tab.url),
            page: tab.page === "error" ? "web" : tab.page,
            query: tab.query || "",
            previousPage: tab.previousPage || "home"
        }))
    };
    void window.jupiterAPI.saveBrowserSession(snapshot);
}

async function restoreBrowserSession() {
    try {
        if (settings.restoreSessionOnStartup === false) {
            createTab();
            return;
        }
        const result = await window.jupiterAPI.getBrowserSession();
        const saved = result?.success ? result.session : null;
        if (!Array.isArray(saved?.tabs) || !saved.tabs.length) {
            createTab();
            return;
        }

        for (const entry of saved.tabs.slice(0, 100)) {
            const url = safeSavedUrl(entry?.url);
            const page = ["home", "web", "search", "games", "settings", "downloads", "editor", "easter"].includes(entry?.page)
                ? entry.page
                : "home";
            const restoredPage = page === "web" && !url ? "home" : page;
            tabs.push({
                id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
                title: String(entry?.title || "New Tab").slice(0, 200),
                url,
                page: restoredPage,
                query: restoredPage === "search" ? String(entry?.query || "").slice(0, 500) : "",
                previousPage: ["home", "web", "search", "games", "downloads", "editor", "easter"].includes(entry?.previousPage) ? entry.previousPage : "home",
                hasWebContent: restoredPage === "web" && Boolean(url),
                canGoBack: false,
                canGoForward: false,
                isLoading: restoredPage === "web" && Boolean(url)
            });
        }

        const requestedIndex = Number.isInteger(saved.activeIndex) ? saved.activeIndex : 0;
        const activeIndex = Math.max(0, Math.min(tabs.length - 1, requestedIndex));
        activeTabId = tabs[activeIndex].id;
        renderTabs();
        for (const tab of tabs) {
            if (tab.hasWebContent) window.jupiterAPI.controlWebTab({ action: "create", id: tab.id, url: tab.url });
        }
        const current = activeTab();
        showPage(current.page);
        if (current.page === "search" && current.query) performJupiterSearch(current.query, false);
        if (current.page === "editor") runCodeEditorPreview();
        scheduleBrowserSessionSave();
    } catch (error) {
        console.warn("Could not restore the previous browser session:", error);
        if (!tabs.length) createTab();
    }
}

function showPage(page) {
    homePage.style.display = page === "home" ? "flex" : "none";
    codeEditorPage.style.display = page === "editor" ? "block" : "none";
    jupiterEasterPage.style.display = page === "easter" ? "grid" : "none";
    pageError.style.display = page === "error" ? "grid" : "none";
    gamesPage.style.display = page === "games" ? "block" : "none";
    jupiterSearchPage.style.display = page === "search" ? "block" : "none";
    settingsPage.style.display = page === "settings" ? "block" : "none";
    downloadsPage.style.display = page === "downloads" ? "block" : "none";
    browserContainer.style.display = page === "web" ? "block" : "none";
    const tab = activeTab();
    window.jupiterGames?.setVisible(page === "games");
    window.jupiterAPI.controlWebTab({
        action: "activate",
        id: tab?.hasWebContent ? tab.id : null,
        visible: page === "web" && Boolean(tab?.hasWebContent)
    });
    addressBar.value = (page === "web" || page === "error") && tab ? tab.url : "";
    updateNavigationButtons(tab);
    updateTrackerActivityIndicator();
    if (page === "search" && tab && tab.query) {
        searchInput.value = tab.query;
    }
    scheduleBrowserSessionSave();
}

renderDownloadHistory();
window.jupiterAPI.onDownloadUpdate(receiveDownloadUpdate);

downloadsButton.addEventListener("click", () => {
    const tab = activeTab() || createTab();
    if (tab.page === "downloads") {
        tab.page = tab.previousPage || "home";
        tab.previousPage = "";
    } else {
        tab.previousPage = tab.page;
        tab.page = "downloads";
    }
    showPage(tab.page);
    renderTabs();
});

clearDownloadsButton.addEventListener("click", () => {
    downloadRecords = downloadRecords.filter(entry => ["choosing", "downloading"].includes(entry.state));
    saveDownloadHistory();
});

downloadList.addEventListener("click", async event => {
    const button = event.target.closest("button[data-download-action]");
    if (!button) return;
    button.disabled = true;
    const entry = downloadRecords.find(item => item.id === button.dataset.downloadId);
    let result;
    try { result = await window.jupiterAPI.downloadAction(button.dataset.downloadId, button.dataset.downloadAction, entry?.path || ""); }
    catch (error) { result = { success: false, error: error.message || "Could not open this download." }; }
    button.disabled = false;
    if (!result?.success && !result?.cancelled) {
        const entry = downloadRecords.find(item => item.id === button.dataset.downloadId);
        if (entry) {
            entry.state = "interrupted";
            if (result?.error) entry.error = result.error;
            saveDownloadHistory();
        }
    }
});

function searchUrl(query) {
    const engine = typeof settings === "undefined" ? "jupiter" : settings.searchEngine;
    const urls = {
        google: "https://www.google.com/search",
        opera: "https://www.google.com/search?client=opera&sourceid=opera",
        brave: "https://search.brave.com/search",
        bing: "https://www.bing.com/search",
        duckduckgo: "https://duckduckgo.com/"
    };
    const url = new URL(urls[engine] || urls.google);
    url.searchParams.set("q", query);
    return url.toString();
}

function normalizeAddress(value) {
    const input = value.trim();
    if (!input) return null;
    if (/^https?:\/\//i.test(input)) return input;
    if (/^[\w.-]+\.[a-z]{2,}(?::\d+)?(?:\/.*)?$/i.test(input)) return `https://${input}`;
    return null;
}

function navigateInput(value) {
    const command = value.trim().toLowerCase();
    if (command === "about:jupiter" || command === "jupiter://easter-eggs") {
        openJupiterEasterEggs();
        return;
    }
    if (command === "jupiter://studio") {
        openCodeEditor();
        return;
    }
    const url = normalizeAddress(value);
    if (url) navigateToURL(url);
    else openSearch(value);
}

function openJupiterEasterEggs() {
    const tab = activeTab() || createTab();
    tab.page = "easter";
    tab.title = "Jupiter’s Easter eggs";
    tab.query = "";
    tab.url = "";
    showPage("easter");
    renderTabs();
}

function openCodeEditor() {
    const tab = activeTab() || createTab();
    tab.page = "editor";
    tab.title = "Jupiter Studio";
    tab.query = "";
    tab.url = "";
    showPage("editor");
    renderTabs();
    void refreshPythonRuntimeInfo();
    runCodeEditorPreview();
    codeEditorSource.focus();
}

const starterCode = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Jupiter project</title>
  <style>
    body { font: 16px system-ui; max-width: 42rem; margin: 3rem auto; padding: 0 1rem; color: #26324a; }
    h1 { color: #c85d42; }
  </style>
</head>
<body>
  <h1>Hello, Jupiter!</h1>
  <p>Change this code, then choose Run preview.</p>
</body>
</html>`;

const starterTemplates = {
    html: starterCode,
    javascript: `// Jupiter Studio JavaScript starter\nconsole.log("Hello from Jupiter!");\n\nconst greeting = document.createElement("h1");\ngreeting.textContent = "JavaScript is ready";\ndocument.body.appendChild(greeting);`,
    css: `/* Jupiter Studio CSS starter */\nbody {\n    font-family: system-ui, sans-serif;\n    max-width: 42rem;\n    margin: 3rem auto;\n    padding: 1rem;\n    color: #26324a;\n}\n\nh1 {\n    color: #c85d42;\n}`,
    json: `{\n    "project": "Jupiter Studio",\n    "offline": true,\n    "message": "Hello, Jupiter!"\n}\n`,
    c: `/* Jupiter Studio C starter */\n#include <stdio.h>\n\nint main(void) {\n    puts("Hello from C in Jupiter Studio!");\n    return 0;\n}\n`,
    cpp: `// Jupiter Studio C++ starter\n#include <iostream>\n\nint main() {\n    std::cout << "Hello from C++ in Jupiter Studio!\\n";\n    return 0;\n}\n`,
    java: `// Jupiter Studio Java starter\npublic class JupiterProgram {\n    public static void main(String[] args) {\n        System.out.println("Hello from Java in Jupiter Studio!");\n    }\n}\n`,
    python: `# Jupiter Studio Python starter\n\nprint("Hello from Jupiter!")\n`,
    pygame: `# Jupiter Studio Pygame starter\n# Install pygame-ce with: python -m pip install --user pygame-ce\nimport pygame\n\npygame.init()\nscreen = pygame.display.set_mode((640, 400))\npygame.display.set_caption("My Jupiter game")\nclock = pygame.time.Clock()\nrunning = True\n\nwhile running:\n    for event in pygame.event.get():\n        if event.type == pygame.QUIT:\n            running = False\n\n    screen.fill((18, 38, 48))\n    pygame.draw.circle(screen, (65, 196, 194), (320, 200), 36)\n    pygame.display.flip()\n    clock.tick(60)\n\npygame.quit()\n`,
    text: "Welcome to Jupiter Studio.\n\nWrite notes or plain text here.\n"
};

const editorDefaultNames = new Set(["jupiter-project.html", "jupiter-project.js", "jupiter-project.css", "jupiter-project.json", "jupiter-project.c", "jupiter-project.cpp", "jupiter-project.java", "jupiter-project.py", "jupiter-project.txt", "pygame-starter.py"]);
const editorExtensions = { html: "html", javascript: "js", css: "css", json: "json", c: "c", cpp: "cpp", java: "java", python: "py", pygame: "py", text: "txt" };
const isPythonEditorLanguage = language => language === "python" || language === "pygame";
const pythonRunButtonLabel = () => pythonRunId ? "■ Stop Python" : codeEditorLanguage.value === "pygame" ? "▶ Run Pygame" : "▶ Run Python";
const defaultEditorFilename = language => language === "pygame" ? "pygame-starter.py" : `jupiter-project.${editorExtensions[language] || "txt"}`;
const editorLanguageSources = {};
let lastEditorLanguage = "html";
let pythonRunId = null;
let pythonRunOutput = "";
let pythonProducedOutput = false;
let pythonRuntimeVersion = "";
let pythonRuntimePath = "";
let pygameRuntimeInfo = { available: false };
let pendingPythonEvents = [];
let nativeRunId = null;
let nativeRunOutput = "";
let pendingNativeEvents = [];
let nativeCompilerInfo = null;

function loadCodeEditorDraft() {
    try {
        const saved = JSON.parse(localStorage.getItem(CODE_EDITOR_DRAFT_KEY) || "null");
        if (saved && typeof saved === "object") {
            if (typeof saved.name === "string") codeEditorFilename.value = saved.name.slice(0, 120);
            if (Object.hasOwn(starterTemplates, saved.language)) codeEditorLanguage.value = saved.language;
            const looksLikeHtmlDocument = source => /^\s*(?:<!doctype\s+html\b|<html\b|<head\b|<body\b)/i.test(source.slice(0, 256));
            if (saved.sources && typeof saved.sources === "object") {
                for (const language of Object.keys(starterTemplates)) {
                    const source = saved.sources[language];
                    if (typeof source === "string" && (language === "html" || !looksLikeHtmlDocument(source))) {
                        editorLanguageSources[language] = source.slice(0, 2 * 1024 * 1024);
                    }
                }
            }
            if (typeof saved.source === "string" && !editorLanguageSources[saved.language]
                && (saved.language === "html" || !looksLikeHtmlDocument(saved.source))) {
                editorLanguageSources[saved.language] = saved.source.slice(0, 2 * 1024 * 1024);
            }
            // Older versions kept the Pygame starter inside Python. Preserve
            // that source under its own option and restore a plain Python base.
            if (editorLanguageSources.python && /^\s*import\s+pygame\b/m.test(editorLanguageSources.python)) {
                editorLanguageSources.pygame ??= editorLanguageSources.python;
                editorLanguageSources.python = starterTemplates.python;
                if (saved.language === "python") codeEditorLanguage.value = "pygame";
            }
            if (editorDefaultNames.has(codeEditorFilename.value) && codeEditorFilename.value !== defaultEditorFilename(codeEditorLanguage.value)) {
                codeEditorFilename.value = defaultEditorFilename(codeEditorLanguage.value);
            }
        }
    } catch {}
    lastEditorLanguage = codeEditorLanguage.value;
    codeEditorSource.value = editorLanguageSources[lastEditorLanguage] ?? starterTemplates[lastEditorLanguage];
}

function saveCodeEditorDraft() {
    try {
        editorLanguageSources[codeEditorLanguage.value] = codeEditorSource.value.slice(0, 2 * 1024 * 1024);
        localStorage.setItem(CODE_EDITOR_DRAFT_KEY, JSON.stringify({
            name: codeEditorFilename.value.slice(0, 120),
            language: codeEditorLanguage.value,
            source: codeEditorSource.value.slice(0, 2 * 1024 * 1024),
            sources: editorLanguageSources
        }));
        codeEditorStatus.textContent = "Draft saved on this device.";
    } catch {
        codeEditorStatus.textContent = "Could not save the local draft. Use Save file to keep a copy.";
    }
}

function escapePreviewText(value) {
    return value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
}

let jsonRenderedNodes = 0;
function renderJsonValue(container, key, value, depth = 0) {
    if (jsonRenderedNodes >= 10000 || depth >= 40) {
        if (jsonRenderedNodes === 10000) {
            const limit = document.createElement("p");
            limit.textContent = "Preview shortened for very large or deeply nested JSON.";
            container.append(limit);
        }
        jsonRenderedNodes += 1;
        return;
    }
    jsonRenderedNodes += 1;
    const isContainer = value !== null && typeof value === "object";
    if (isContainer) {
        const entries = Array.isArray(value) ? value.map((item, index) => [String(index), item]) : Object.entries(value);
        const details = document.createElement("details");
        if (depth === 0) details.open = true;
        const summary = document.createElement("summary");
        if (key !== null) {
            const keyNode = document.createElement("span");
            keyNode.className = "json-key";
            keyNode.textContent = `${key}: `;
            summary.append(keyNode);
        }
        summary.append(document.createTextNode(`${Array.isArray(value) ? "Array" : "Object"} · ${entries.length} ${entries.length === 1 ? "item" : "items"}`));
        details.append(summary);
        for (const [childKey, childValue] of entries) renderJsonValue(details, childKey, childValue, depth + 1);
        if (!entries.length) details.append(document.createTextNode(Array.isArray(value) ? "[]" : "{}"));
        container.append(details);
        return;
    }
    const row = document.createElement("div");
    row.style.paddingInlineStart = `${Math.min(depth, 12) * 16}px`;
    if (key !== null) {
        const keyNode = document.createElement("span");
        keyNode.className = "json-key";
        keyNode.textContent = `${key}: `;
        row.append(keyNode);
    }
    const valueNode = document.createElement("span");
    valueNode.className = value === null ? "json-null" : typeof value === "string" ? "json-string" : typeof value === "number" ? "json-number" : "json-boolean";
    valueNode.textContent = JSON.stringify(value);
    row.append(valueNode);
    container.append(row);
}

function updateJsonOutput() {
    codeEditorJsonOutput.replaceChildren();
    jsonRenderedNodes = 0;
    try {
        const value = JSON.parse(codeEditorSource.value);
        renderJsonValue(codeEditorJsonOutput, null, value);
        codeEditorStatus.textContent = "Valid JSON · expanded as an interactive data tree. JSON stores data; it does not execute like JavaScript.";
    } catch (error) {
        const message = document.createElement("p");
        message.textContent = `Invalid JSON: ${error.message}`;
        codeEditorJsonOutput.append(message);
        codeEditorStatus.textContent = `JSON parse error: ${error.message}`;
    }
}

let sandboxPreviewRequest = 0;
function loadSandboxPreview(documentHtml) {
    const request = ++sandboxPreviewRequest;
    window.jupiterAPI.getCodeEditorPreviewUrl(documentHtml).then(result => {
        if (request !== sandboxPreviewRequest) return;
        if (!result?.success || !result.url) {
            codeEditorStatus.textContent = result?.error || "The offline preview could not start.";
            return;
        }
        codeEditorPreview.src = result.url;
    }).catch(error => {
        if (request === sandboxPreviewRequest) codeEditorStatus.textContent = error.message || "The offline preview could not start.";
    });
}

function makeCodePreviewDocument() {
    const source = codeEditorSource.value;
    const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: blob:; media-src data: blob:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; font-src data:; connect-src 'none'; form-action 'none'; base-uri 'none'">`;
    if (codeEditorLanguage.value === "html") {
        if (/<head\b[^>]*>/i.test(source)) return source.replace(/<head\b[^>]*>/i, match => `${match}${policy}`);
        if (/<html\b[^>]*>/i.test(source)) return source.replace(/<html\b[^>]*>/i, match => `${match}<head>${policy}</head>`);
        return `<!doctype html><html><head>${policy}<meta charset="utf-8"></head><body>${source}</body></html>`;
    }
    if (codeEditorLanguage.value === "javascript") {
        const safeScript = source.replace(/<\/script/gi, "<\\/script");
        return `<!doctype html><html><head>${policy}<meta charset="utf-8"></head><body><pre id="output" style="font:14px monospace;white-space:pre-wrap"></pre><script>const output=document.getElementById('output');console.log=(...values)=>output.append(document.createTextNode(values.join(' ')+'\\n'));try{${safeScript}}catch(error){output.textContent=error.stack||String(error)}</script></body></html>`;
    }
    if (codeEditorLanguage.value === "css") {
        return `<!doctype html><html><head>${policy}<meta charset="utf-8"><style>${source.replace(/<\/style/gi, "<\\/style")}</style></head><body><h1>CSS preview</h1><p>Edit the CSS to style this sample page.</p><button>A sample button</button></body></html>`;
    }
    if (["c", "cpp", "java"].includes(codeEditorLanguage.value)) {
        const label = ({ c: "C", cpp: "C++", java: "Java" })[codeEditorLanguage.value];
        return `<!doctype html><html><head>${policy}<meta charset="utf-8"></head><body style="font:15px system-ui;padding:1rem;color:#26324a"><h2>${label} program</h2><p>Use <strong>Compile &amp; Run</strong> to build and run this source with tools already installed on this PC.</p><p>Native programs have the same access to your files and network as your OS account. Only run code you trust.</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere;background:#111923;color:#e6edf3;padding:1rem;border-radius:10px;font:13px/1.6 monospace">${escapePreviewText(source)}</pre></body></html>`;
    }
    if (isPythonEditorLanguage(codeEditorLanguage.value)) {
        const isPygame = codeEditorLanguage.value === "pygame";
        const heading = isPygame ? "Pygame runs on this PC" : "Python runs on this PC";
        const note = isPygame ? "Choose Run Pygame to start this game in its own window. Pygame Community Edition must be installed in the selected Python environment." : "Choose Run Python to start this program.";
        return `<!doctype html><html><head>${policy}<meta charset="utf-8"></head><body style="font:15px system-ui;padding:1rem;color:#26324a"><h2>${heading}</h2><p>${note}</p><pre style="white-space:pre-wrap;overflow-wrap:anywhere;background:#111923;color:#e6edf3;padding:1rem;border-radius:10px;font:13px/1.6 monospace">${escapePreviewText(source)}</pre></body></html>`;
    }
    return `<!doctype html><html><head>${policy}<meta charset="utf-8"></head><body><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:14px monospace;padding:1rem">${escapePreviewText(source)}</pre></body></html>`;
}

function runCodeEditorPreview() {
    saveCodeEditorDraft();
    const language = codeEditorLanguage.value;
    const directText = language === "text";
    const showJson = language === "json";
    codeEditorPreview.hidden = directText || showJson;
    codeEditorTextOutput.hidden = !directText;
    codeEditorJsonOutput.hidden = !showJson;
    codeEditorInstallPygameButton.hidden = language !== "pygame" || Boolean(pygameRuntimeInfo.available);
    codeEditorInstallClassicPygameButton.hidden = codeEditorInstallPygameButton.hidden;
    if (directText) codeEditorTextOutput.textContent = codeEditorSource.value;
    else if (showJson) updateJsonOutput();
    else loadSandboxPreview(makeCodePreviewDocument());
    if (isPythonEditorLanguage(codeEditorLanguage.value)) {
        const isPygame = codeEditorLanguage.value === "pygame";
        codeEditorOutputMode.textContent = isPygame ? "Pygame output · game opens in a window" : "Python output";
        codeEditorRunButton.disabled = false;
        codeEditorRunButton.textContent = pythonRunButtonLabel();
        codeEditorRunButton.title = pythonRunId ? "Stop the running Python program" : "Run this program with Python installed on this PC";
        if (!pythonRuntimeVersion) codeEditorStatus.textContent = isPygame
            ? "Install Python 3 and Pygame Community Edition (`python -m pip install --user pygame-ce`) to run this starter."
            : "Python programs run on this PC. Install Python 3 to enable them. Only run code you trust; it uses your OS account's normal file and network access.";
        else codeEditorStatus.textContent = isPygame
            ? pygameRuntimeInfo.available ? `${pygameRuntimeInfo.pythonVersion} · ${pygameRuntimeInfo.path} · ${pygameRuntimeInfo.isCommunityEdition ? "Pygame Community Edition" : "Pygame"} ${pygameRuntimeInfo.version} is ready.` : `Pygame is missing from the detected Python installations. Choose Install pygame-ce to install it for ${pygameRuntimeInfo.pythonVersion || pythonRuntimeVersion}.`
            : `${pythonRuntimeVersion} is ready. Only run code you trust.`;
    } else {
        codeEditorOutputMode.textContent = showJson ? "JSON · interactive data tree" : directText ? "Plain text · source view"
            : language === "css" ? "CSS · styled sample page"
                : language === "html" ? "HTML · rendered page"
                    : language === "javascript" ? "JavaScript · rendered page and console" : "Offline sandbox";
        codeEditorRunButton.disabled = false;
        codeEditorRunButton.textContent = directText || showJson ? "↻ Refresh output" : ["c", "cpp", "java"].includes(language) ? "Compile & Run" : "▶ Run preview";
        codeEditorRunButton.title = "Run preview in the offline sandbox";
        if (directText) codeEditorStatus.textContent = "Plain text is shown directly in the output pane.";
        else if (!showJson) codeEditorStatus.textContent = language === "css" ? "CSS is applied to a sample page in the offline preview. Edit the CSS, then refresh the preview."
                : language === "html" ? "HTML is rendered in the offline preview. Scripts and network access are restricted by the sandbox."
                    : language === "javascript" ? "JavaScript runs in the offline preview. Network access is disabled; console.log output appears here."
                        : ["c", "cpp", "java"].includes(language) ? "C, C++, and Java require locally installed compiler tools. Running native code gives it your account’s normal file and network access."
                            : "Preview refreshed in the offline sandbox with network access disabled.";
    }
}

function renderPythonRunOutput() {
    const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';">`;
    const escaped = escapePreviewText(pythonRunOutput || "Python is running. Printed output appears here; Pygame opens in its own window.");
    loadSandboxPreview(`<!doctype html><html><head>${policy}<meta charset="utf-8"></head><body style="font:13px/1.55 system-ui;margin:0;padding:14px;background:#101820;color:#e6edf3"><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.55 ui-monospace,Consolas,monospace">${escaped}</pre></body></html>`);
}

async function runPythonEditor() {
    saveCodeEditorDraft();
    await refreshPythonRuntimeInfo();
    const needsPygame = codeEditorLanguage.value === "pygame" || /^\s*(?:import\s+pygame\b|from\s+pygame\b)/m.test(codeEditorSource.value);
    if (needsPygame && !pygameRuntimeInfo.available) {
        codeEditorInstallPygameButton.hidden = false;
        codeEditorInstallClassicPygameButton.hidden = false;
        codeEditorStatus.textContent = "Pygame cannot be imported yet. Choose Install pygame-ce, then run the game again.";
        pythonRunOutput = `Pygame is missing. Installation target: ${pygameRuntimeInfo.path || pythonRuntimePath || "Python"}`;
        renderPythonRunOutput();
        return;
    }
    pythonRunOutput = "Starting Python…\n";
    pythonProducedOutput = false;
    renderPythonRunOutput();
    codeEditorRunButton.disabled = true;
    codeEditorStatus.textContent = "Finding Python and starting your program…";
    let result;
    pythonRunId = "starting";
    pendingPythonEvents = [];
    try { result = await window.jupiterAPI.runPythonScript(codeEditorSource.value, needsPygame); }
    catch (error) { result = { success: false, error: error.message || "Could not start Python." }; }
    codeEditorRunButton.disabled = false;
    if (!result?.success) {
        pythonRunId = null;
        pendingPythonEvents = [];
        pythonRunOutput += `${result?.error || "Could not start Python."}\n`;
        renderPythonRunOutput();
        codeEditorStatus.textContent = result?.error || "Could not start Python.";
        codeEditorRunButton.textContent = pythonRunButtonLabel();
        codeEditorRunButton.title = "Run this program with Python installed on this PC";
        return;
    }
    pythonRunId = result.runId;
    pythonRuntimeVersion = result.version || pythonRuntimeVersion;
    pythonRuntimePath = result.path || pythonRuntimePath;
    pythonRunOutput = `${pythonRuntimeVersion || "Python 3"} · ${pythonRuntimePath || "selected interpreter"}\n\n`;
    codeEditorOutputMode.textContent = "Local Python output";
    codeEditorRunButton.textContent = "■ Stop Python";
    codeEditorRunButton.title = "Stop the running Python program";
    codeEditorStatus.textContent = `Running with ${pythonRuntimeVersion}. Pygame opens in its own window. This program has your account's normal access; only run code you trust.`;
    for (const pending of pendingPythonEvents.splice(0)) handlePythonRunEvent(pending);
}

async function stopPythonEditor() {
    if (!pythonRunId) return;
    codeEditorRunButton.disabled = true;
    codeEditorStatus.textContent = "Stopping Python…";
    try { await window.jupiterAPI.stopPythonScript(); }
    catch { codeEditorStatus.textContent = "Could not stop Python yet."; }
}

function renderNativeRunOutput() {
    codeEditorPreview.hidden = false;
    codeEditorTextOutput.hidden = true;
    const policy = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline';">`;
    loadSandboxPreview(`<!doctype html><html><head>${policy}<meta charset="utf-8"></head><body style="font:13px/1.55 system-ui;margin:0;padding:14px;background:#101820;color:#e6edf3"><pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.55 ui-monospace,Consolas,monospace">${escapePreviewText(nativeRunOutput || "Compiling native source…")}</pre></body></html>`);
}

async function runNativeEditor() {
    saveCodeEditorDraft();
    nativeRunOutput = "Compiling source…\n";
    renderNativeRunOutput();
    codeEditorRunButton.disabled = true;
    codeEditorStatus.textContent = "Checking for a local compiler and building your program…";
    nativeRunId = "starting";
    pendingNativeEvents = [];
    let result;
    try { result = await window.jupiterAPI.runNativeProgram(codeEditorLanguage.value, codeEditorSource.value); }
    catch (error) { result = { success: false, error: error.message || "Could not start the compiler." }; }
    codeEditorRunButton.disabled = false;
    if (!result?.success) {
        nativeRunId = null;
        pendingNativeEvents = [];
        nativeRunOutput += `${result?.error || "Could not compile this program."}\n`;
        renderNativeRunOutput();
        codeEditorOutputMode.textContent = "Native compiler output";
        codeEditorStatus.textContent = result?.error || "Could not compile this program.";
        codeEditorRunButton.textContent = "Compile & Run";
        return;
    }
    nativeRunId = result.runId;
    nativeRunOutput = `${({ c: "C", cpp: "C++", java: "Java" })[codeEditorLanguage.value]} toolchain: ${result.compiler}\n${result.path}\n\nBuild started…\n`;
    codeEditorOutputMode.textContent = "Local native output";
    codeEditorRunButton.textContent = "■ Stop program";
    codeEditorStatus.textContent = "Compiling and running locally. Native code has your account’s normal access; only run code you trust.";
    renderNativeRunOutput();
    for (const pending of pendingNativeEvents.splice(0)) handleNativeRunEvent(pending);
}

async function stopNativeEditor() {
    if (!nativeRunId) return;
    codeEditorRunButton.disabled = true;
    codeEditorStatus.textContent = "Stopping native program…";
    try { await window.jupiterAPI.stopNativeProgram(); }
    catch { codeEditorStatus.textContent = "Could not stop the program yet."; }
}

function runCodeEditorAction() {
    if (["c", "cpp", "java"].includes(codeEditorLanguage.value)) {
        if (nativeRunId) void stopNativeEditor();
        else void runNativeEditor();
        return;
    }
    if (!isPythonEditorLanguage(codeEditorLanguage.value)) {
        runCodeEditorPreview();
        return;
    }
    if (pythonRunId) void stopPythonEditor();
    else void runPythonEditor();
}

function handleNativeRunEvent(event) {
    if (!event || event.runId !== nativeRunId) return;
    if (event.type === "output") {
        nativeRunOutput += String(event.text || "");
        renderNativeRunOutput();
    } else if (event.type === "output-limit") {
        nativeRunOutput += "\n[Output limit reached; further text is hidden.]\n";
        renderNativeRunOutput();
    } else if (event.type === "finished") {
        if (event.message && event.message !== "Jupiter closed") nativeRunOutput += `\n${event.message}\n`;
        if (event.code !== 0 && event.code !== -1) nativeRunOutput += `\nProgram exited with code ${event.code}.\n`;
        if (!nativeRunOutput.includes("\n\n") || !nativeRunOutput.split("\n\n").slice(1).join("\n\n").trim()) nativeRunOutput += "\nProgram finished without writing anything to the console.\n";
        nativeRunId = null;
        codeEditorRunButton.disabled = false;
        codeEditorRunButton.textContent = "Compile & Run";
        codeEditorOutputMode.textContent = "Local native output";
        codeEditorStatus.textContent = event.message ? `Native program stopped: ${event.message}` : event.code === 0 ? "Native program finished." : `Native program exited with code ${event.code}. See output.`;
        renderNativeRunOutput();
    }
}

window.jupiterAPI.onNativeRunEvent(event => {
    if (nativeRunId === "starting") pendingNativeEvents.push(event);
    else handleNativeRunEvent(event);
});

window.jupiterAPI.getNativeCompilerInfo().then(info => {
    nativeCompilerInfo = info;
    if (["c", "cpp", "java"].includes(codeEditorLanguage.value)) {
        const compiler = info?.[codeEditorLanguage.value];
        codeEditorStatus.textContent = compiler?.available
            ? `${({ c: "C", cpp: "C++", java: "Java" })[codeEditorLanguage.value]} toolchain detected: ${compiler.name}. Use Compile & Run to build locally.`
            : `${({ c: "C", cpp: "C++", java: "Java JDK" })[codeEditorLanguage.value]} compiler not found. Install the required toolchain, then restart Jupiter.`;
    }
}).catch(() => { nativeCompilerInfo = null; });

function handlePythonRunEvent(event) {
    if (!event || event.runId !== pythonRunId) return;
    if (event.type === "output") {
        pythonProducedOutput = true;
        pythonRunOutput += String(event.text || "");
        renderPythonRunOutput();
    } else if (event.type === "output-limit") {
        pythonRunOutput += "\n[Output limit reached; further text is hidden.]\n";
        renderPythonRunOutput();
    } else if (event.type === "finished") {
        const wasStopped = Boolean(event.message);
        if (event.message && event.message !== "Jupiter closed") pythonRunOutput += `\n${event.message}\n`;
        if (event.code !== 0 && event.code !== -1) pythonRunOutput += `\nPython exited with code ${event.code}.\n`;
        pythonRunId = null;
        codeEditorRunButton.disabled = false;
        codeEditorRunButton.textContent = pythonRunButtonLabel();
        codeEditorRunButton.title = "Run this program with Python installed on this PC";
        codeEditorOutputMode.textContent = "Local Python output";
        if (!pythonProducedOutput) pythonRunOutput += "Program finished without writing anything to the console.\n";
        codeEditorStatus.textContent = wasStopped ? "Python program stopped." : event.code === 0 ? "Python program finished." : `Python exited with code ${event.code}. See the output for details.`;
        renderPythonRunOutput();
    }
}

window.jupiterAPI.onPythonRunEvent(event => {
    if (pythonRunId === "starting") pendingPythonEvents.push(event);
    else handlePythonRunEvent(event);
});

async function refreshPythonRuntimeInfo() {
    try {
    const [info, pygameInfo] = await Promise.all([
        window.jupiterAPI.getPythonRuntimeInfo(),
        window.jupiterAPI.getPygameRuntimeInfo()
    ]);
    pythonRuntimeVersion = info?.available ? String(info.version || "") : "";
    pythonRuntimePath = info?.available ? String(info.path || "") : "";
    pygameRuntimeInfo = pygameInfo || { available: false };
    if (isPythonEditorLanguage(codeEditorLanguage.value) && !pythonRunId) {
        runCodeEditorPreview();
        if (!pythonRuntimeVersion) codeEditorStatus.textContent = "Python is not installed. Install Python 3 to run programs; pygame-ce can be added with `python -m pip install --user pygame-ce`.";
    }
    } catch {}
}
void refreshPythonRuntimeInfo();

async function installEditorPygame(distribution) {
    codeEditorInstallPygameButton.disabled = true;
    codeEditorInstallClassicPygameButton.disabled = true;
    codeEditorStatus.textContent = `Installing ${distribution} for a detected Python under your account.`;
    let result;
    try { result = await window.jupiterAPI.installPygame(distribution); }
    catch (error) { result = { success: false, error: error.message || "Pygame installation failed." }; }
    codeEditorInstallPygameButton.disabled = false;
    codeEditorInstallClassicPygameButton.disabled = false;
    await refreshPythonRuntimeInfo();
    if (result?.success && pygameRuntimeInfo.available) {
        codeEditorStatus.textContent = `${pygameRuntimeInfo.isCommunityEdition ? "Pygame Community Edition" : "Pygame"} ${pygameRuntimeInfo.version} detected for ${pygameRuntimeInfo.pythonVersion}. The starter is ready.`;
    } else {
        const output = String(result?.output || "").trim();
        pythonRunOutput = `${result?.error || `${distribution} could not be installed.`}${output ? `\n\n${output}` : ""}`;
        renderPythonRunOutput();
        codeEditorOutputMode.textContent = "Pygame installation output";
        codeEditorStatus.textContent = result?.error || `${distribution} installation did not complete. The installer output is shown here.`;
    }
}
codeEditorInstallPygameButton.addEventListener("click", () => void installEditorPygame("pygame-ce"));
codeEditorInstallClassicPygameButton.addEventListener("click", () => void installEditorPygame("pygame"));

function showJupiterToast(message) {
    let toast = document.getElementById("jupiterToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "jupiterToast";
        toast.className = "jupiter-toast";
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(showJupiterToast.timer);
    showJupiterToast.timer = setTimeout(() => toast.classList.remove("visible"), 3000);
}

function activateJupiterCosmicMode() {
    document.body.classList.add("jupiter-cosmic-mode");
    if (easterEggMessage) easterEggMessage.textContent = "The Galilean moons are in alignment. Cosmic mode engaged!";
    showJupiterToast("✨ The Galilean moons are aligned!");
    clearTimeout(activateJupiterCosmicMode.timer);
    activateJupiterCosmicMode.timer = setTimeout(() => document.body.classList.remove("jupiter-cosmic-mode"), 6000);
}

loadCodeEditorDraft();

function navigateToURL(url) {
    const tab = activeTab() || createTab();
    tab.offlineError = null;
    tab.offlineFallbackUrl = "";
    tab.page = "web";
    tab.url = url;
    tab.query = "";
    if (tab.hasWebContent) window.jupiterAPI.controlWebTab({ action: "navigate", id: tab.id, url });
    else {
        tab.hasWebContent = true;
        window.jupiterAPI.controlWebTab({ action: "create", id: tab.id, url });
    }
    showPage("web");
    tab.canGoBack = false;
    tab.canGoForward = false;
    updateNavigationButtons(tab);
    renderTabs();
}

function openSearch(query) {
    const value = query.trim();
    if (!value) return;
    if (["about:jupiter", "jupiter://easter-eggs"].includes(value.toLowerCase())) {
        openJupiterEasterEggs();
        return;
    }
    if (value.toLowerCase() === "jupiter://studio") {
        openCodeEditor();
        return;
    }
    const engine = typeof settings === "undefined" ? "jupiter" : settings.searchEngine;
    if (engine !== "jupiter") {
        navigateToURL(searchUrl(value));
        return;
    }
    const tab = activeTab() || createTab();
    tab.page = "search";
    tab.query = value;
    searchInput.value = value;
    showPage("search");
    performJupiterSearch(value);
}

function performHomeSearch() {
    openSearch(homeSearch.value);
}

function createTab(url = "") {
    const tab = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        title: "New Tab",
        url,
        page: url ? "web" : "home",
        hasWebContent: false,
        canGoBack: false,
        canGoForward: false,
        isLoading: false
    };
    tabs.push(tab);
    activeTabId = tab.id;
    renderTabs();
    if (url) navigateToURL(url);
    else showPage("home");
    return tab;
}

function switchTab(id) {
    const tab = tabs.find(item => item.id === id);
    if (!tab) return;
    activeTabId = id;
    renderTabs();
    showPage(tab.page);
    if (tab.page === "search" && tab.query) performJupiterSearch(tab.query, false);
}

function closeTab(id) {
    const index = tabs.findIndex(item => item.id === id);
    if (index < 0) return;
    const wasActive = tabs[index].id === activeTabId;
    const [removed] = tabs.splice(index, 1);
    trackerActivityByTab.delete(removed.id);
    if (removed.hasWebContent) window.jupiterAPI.controlWebTab({ action: "close", id: removed.id });
    if (!tabs.length) {
        activeTabId = null;
        createTab();
    } else if (wasActive) {
        activeTabId = tabs[Math.max(0, index - 1)].id;
        switchTab(activeTabId);
    }
    renderTabs();
}

function renderTabs() {
    tabsContainer.replaceChildren();
    for (const tab of tabs) {
        const item = document.createElement("div");
        item.className = `tab${tab.id === activeTabId ? " active" : ""}`;
        item.title = tab.url || "Jupiter Browser";
        const title = document.createElement("span");
        title.className = "tab-title";
        title.textContent = tab.title || "New Tab";
        const close = document.createElement("button");
        close.className = "tab-close";
        close.type = "button";
        close.title = "Close tab";
        close.textContent = "×";
        close.addEventListener("click", event => {
            event.stopPropagation();
            closeTab(tab.id);
        });
        item.append(title, close);
        item.addEventListener("click", () => switchTab(tab.id));
        tabsContainer.appendChild(item);
    }
    scheduleBrowserSessionSave();
}

function showSettings() {
    const tab = activeTab();
    if (!tab) return;
    tab.previousPage = tab.page;
    tab.page = "settings";
    showPage("settings");
}

function updateNavigationButtons(tab = activeTab()) {
    backButton.disabled = !tab || (tab.page === "web" ? !tab.canGoBack : tab.page === "home");
    forwardButton.disabled = !tab || tab.page !== "web" || !tab.canGoForward;
    renderCurrentBookmarkButton(tab);
    renderSiteCompatibilityButton(tab);
}

function siteDomainIsAllowed(tab) {
    try {
        const host = new URL(safeSavedUrl(tab?.url)).hostname.toLowerCase();
        return settings.adBlockAllowlist.some(domain => host === domain || host.endsWith("." + domain));
    } catch {
        return false;
    }
}

function renderSiteCompatibilityButton(tab = activeTab()) {
    const currentPageIsWeb = tab?.page === "web" || (tab?.page === "settings" && tab.previousPage === "web");
    const currentPageIsError = tab?.page === "error" && Boolean(safeSavedUrl(tab?.offlineError?.url));
    const canFix = (currentPageIsWeb || currentPageIsError) && Boolean(safeSavedUrl(tab?.url)) && settings.adBlockEnabled !== false;
    const alreadyAllowed = siteDomainIsAllowed(tab);
    const recentlyFixed = tab?.compatibilityAutoFixed && Date.now() - tab.compatibilityAutoFixedAt < 5000;
    siteCompatibilityButton.disabled = !canFix || alreadyAllowed;
    siteCompatibilityButton.textContent = recentlyFixed ? "Fixed" : alreadyAllowed ? "Allowed" : "Fix";
    siteCompatibilityButton.classList.toggle("site-compatibility-active", canFix && !alreadyAllowed);
    siteCompatibilityButton.title = alreadyAllowed
        ? "Ad and tracker blocking is already bypassed for this website"
        : canFix
            ? "Retry this site with Jupiter’s ad and tracker blocking bypassed"
            : "Open a website with ad and tracker blocking enabled to use compatibility reload";
}

function renderCurrentBookmarkButton(tab = activeTab()) {
    const url = tab?.page === "web" ? safeSavedUrl(tab.url) : "";
    const bookmark = url ? settings.bookmarks.find(item => item.url === url) : null;
    bookmarkCurrentButton.disabled = !profileBookmarksLoaded || !url;
    bookmarkCurrentButton.classList.toggle("bookmarked", Boolean(bookmark));
    bookmarkCurrentButton.textContent = bookmark ? "★" : "☆";
    bookmarkCurrentButton.title = bookmark ? "Remove this bookmark" : "Add this page to bookmarks";
    bookmarkCurrentButton.setAttribute("aria-label", bookmark ? "Remove this bookmark" : "Add this page to bookmarks");
    bookmarkCurrentButton.setAttribute("aria-pressed", bookmark ? "true" : "false");
}

function saveLinkCollections() {
    settings.bookmarks = settings.bookmarks.slice(0, 100);
    settings.shortcuts = settings.shortcuts.slice(0, 40);
    saveSettings(settings);
    if (profileBookmarksLoaded) {
        void window.jupiterAPI.saveProfileBookmarks(settings.bookmarks).then(result => {
            if (!result?.success) console.error("Could not save bookmarks:", result?.error);
        }).catch(error => console.error("Could not save bookmarks:", error));
    }
    renderBookmarks();
    renderShortcuts();
    renderCurrentBookmarkButton();
}

function renderBookmarks() {
    bookmarkItems.replaceChildren();
    for (const item of settings.bookmarks) {
        const entry = document.createElement("div");
        entry.className = "bookmark-entry";

        const open = document.createElement("button");
        open.className = "bookmark-open";
        open.type = "button";
        open.textContent = item.title;
        open.title = `${item.title} · ${item.url}`;
        open.addEventListener("click", () => navigateToURL(item.url));

        const remove = document.createElement("button");
        remove.className = "bookmark-remove";
        remove.type = "button";
        remove.textContent = "×";
        remove.title = `Remove ${item.title}`;
        remove.setAttribute("aria-label", `Remove bookmark ${item.title}`);
        remove.addEventListener("click", () => {
            settings.bookmarks = settings.bookmarks.filter(bookmark => bookmark.id !== item.id);
            saveLinkCollections();
        });

        entry.append(open, remove);
        bookmarkItems.appendChild(entry);
    }
}

function renderShortcuts() {
    quickLinks.replaceChildren();
    for (const item of settings.shortcuts) {
        const tile = document.createElement("div");
        tile.className = "shortcut-tile";

        const open = document.createElement("button");
        open.className = "shortcut-open";
        open.type = "button";
        open.title = `${item.title} · ${item.url}`;
        const icon = document.createElement("span");
        icon.className = "shortcut-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.textContent = item.title.slice(0, 1).toLocaleUpperCase();
        const label = document.createElement("span");
        label.className = "shortcut-label";
        label.textContent = item.title;
        open.append(icon, label);
        open.addEventListener("click", () => navigateToURL(item.url));

        const actions = document.createElement("div");
        actions.className = "shortcut-actions";
        const edit = document.createElement("button");
        edit.type = "button";
        edit.textContent = "⋯";
        edit.title = `Edit ${item.title}`;
        edit.setAttribute("aria-label", `Edit shortcut ${item.title}`);
        edit.addEventListener("click", () => openLinkEditor("shortcut", item));
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "×";
        remove.title = `Remove ${item.title}`;
        remove.setAttribute("aria-label", `Remove shortcut ${item.title}`);
        remove.addEventListener("click", () => {
            settings.shortcuts = settings.shortcuts.filter(shortcut => shortcut.id !== item.id);
            saveLinkCollections();
        });
        actions.append(edit, remove);
        tile.append(open, actions);
        quickLinks.appendChild(tile);
    }
}

function openLinkEditor(kind, entry = null, initial = null) {
    if (kind === "bookmark" && !profileBookmarksLoaded) return;
    const current = activeTab();
    editingLink = { kind, id: entry?.id || "" };
    linkDialogHeading.textContent = entry
        ? `Edit ${kind === "bookmark" ? "bookmark" : "shortcut"}`
        : `Add ${kind === "bookmark" ? "bookmark" : "shortcut"}`;
    linkTitleInput.value = entry?.title || initial?.title || (current?.page === "web" ? current.title : "");
    linkUrlInput.value = entry?.url || initial?.url || (current?.page === "web" ? safeSavedUrl(current.url) : "");
    linkDialogStatus.textContent = "";
    deleteLinkButton.hidden = !entry;
    if (!linkDialog.open) linkDialog.show();
    linkTitleInput.focus();
    linkTitleInput.select();
}

function normalizedAllowlistDomain(raw) {
    const input = String(raw || "").trim().replace(/^\*\./, "");
    if (!input || input.length > 300) return "";
    try {
        const parsed = new URL(/^[a-z][a-z\d+.-]*:\/\//i.test(input) ? input : `https://${input}`);
        if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) return "";
        return parsed.hostname.toLowerCase().replace(/\.$/, "");
    } catch {
        return "";
    }
}

function saveAdBlockSettings() {
    settings.adBlockEnabled = adBlockEnabledInput.checked;
    saveSettings(settings);
    renderAdBlockSettings();
}

function renderSiteProtectionStatus(status) {
    if (!status || !siteProtectionStatusText) return;
    const lines = (status.feeds || []).map(feed => {
        const updated = feed.updatedAt ? new Date(feed.updatedAt).toLocaleString() : "not downloaded";
        const stale = feed.stale ? " · source data is stale" : "";
        const error = feed.error ? ` · ${feed.error}` : "";
        return `${feed.source}: ${(feed.count || 0).toLocaleString()} entries · ${updated}${stale}${error}`;
    });
    const availability = status.enabled ? "Protection is on." : "Protection is off.";
    const freshness = status.refreshing ? " Updating lists…" : "";
    siteProtectionStatusText.textContent = `${availability} ${status.totalDomains?.toLocaleString?.() || 0} known domains. ${lines.join(" | ")}${freshness}`;
    if (siteProtectionEnabledInput) siteProtectionEnabledInput.checked = status.enabled !== false;
}

async function updateSiteProtectionStatus() {
    try { renderSiteProtectionStatus(await window.jupiterAPI.getSiteProtectionStatus()); }
    catch { siteProtectionStatusText.textContent = "Could not read site protection status."; }
}

siteProtectionEnabledInput.checked = settings.siteProtectionEnabled !== false;
siteProtectionEnabledInput.addEventListener("change", () => {
    settings.siteProtectionEnabled = siteProtectionEnabledInput.checked;
    saveSettings(settings);
    updateSiteProtectionStatus();
});
refreshSiteProtectionButton.addEventListener("click", async () => {
    refreshSiteProtectionButton.disabled = true;
    refreshSiteProtectionButton.textContent = "Updating…";
    try { renderSiteProtectionStatus(await window.jupiterAPI.refreshSiteProtection()); }
    catch { siteProtectionStatusText.textContent = "Could not update threat lists. Existing cached lists remain available."; }
    finally {
        refreshSiteProtectionButton.disabled = false;
        refreshSiteProtectionButton.textContent = "Update lists now";
        updateSiteProtectionStatus();
    }
});
window.jupiterAPI.onSiteProtectionStatus(renderSiteProtectionStatus);
updateSiteProtectionStatus();

function renderAdBlockSettings() {
    const enabled = settings.adBlockEnabled !== false;
    adBlockEnabledInput.checked = enabled;
    adBlockButton.classList.toggle("ad-block-on", enabled);
    adBlockButton.classList.toggle("ad-block-off", !enabled);
    adBlockButton.title = enabled ? "Ad blocker is on · click to turn off" : "Ad blocker is off · click to turn on";
    adBlockButton.setAttribute("aria-label", enabled ? "Turn ad blocker off" : "Turn ad blocker on");
    adBlockAllowlistList.replaceChildren();
    for (const domain of settings.adBlockAllowlist) {
        const entry = document.createElement("span");
        entry.className = "allowlist-entry";
        const name = document.createElement("span");
        name.textContent = domain;
        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "×";
        remove.title = `Remove ${domain} from allowed sites`;
        remove.setAttribute("aria-label", `Remove ${domain} from allowed sites`);
        remove.addEventListener("click", () => {
            settings.adBlockAllowlist = settings.adBlockAllowlist.filter(item => item !== domain);
            saveSettings(settings);
            renderAdBlockSettings();
        });
        entry.append(name, remove);
        adBlockAllowlistList.appendChild(entry);
    }
    const currentTab = activeTab();
    const currentPageIsWeb = currentTab?.page === "web" ||
        (currentTab?.page === "settings" && currentTab.previousPage === "web");
    allowCurrentSiteButton.disabled = !currentPageIsWeb || !safeSavedUrl(currentTab?.url);
    renderSiteCompatibilityButton(currentTab);
    updateTrackerActivityIndicator();
}

function addAllowedDomain(raw) {
    const domain = normalizedAllowlistDomain(raw);
    if (!domain) {
        allowSiteInput.setCustomValidity("Enter a valid website domain, such as example.com.");
        allowSiteInput.reportValidity();
        return false;
    }
    allowSiteInput.setCustomValidity("");
    if (!settings.adBlockAllowlist.includes(domain)) {
        settings.adBlockAllowlist.push(domain);
        settings.adBlockAllowlist = settings.adBlockAllowlist.slice(0, 100);
    }
    allowSiteInput.value = "";
    saveSettings(settings);
    renderAdBlockSettings();
    return true;
}

addressBar.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        event.preventDefault();
        navigateInput(addressBar.value);
    }
});
homeSearchButton.addEventListener("click", performHomeSearch);
homeSearch.addEventListener("keydown", event => {
    if (event.key === "Enter") performHomeSearch();
});
document.querySelectorAll(".quick-link").forEach(button => {
    button.addEventListener("click", () => navigateToURL(button.dataset.url));
});
bookmarkCurrentButton.addEventListener("click", () => {
    const tab = activeTab();
    const url = tab?.page === "web" ? safeSavedUrl(tab.url) : "";
    if (!url) return;
    const existing = settings.bookmarks.find(item => item.url === url);
    if (existing) {
        settings.bookmarks = settings.bookmarks.filter(item => item.id !== existing.id);
    } else {
        if (settings.bookmarks.length >= 100) {
            bookmarkCurrentButton.title = "You have reached the 100 bookmark limit";
            return;
        }
        let fallbackTitle = url;
        try { fallbackTitle = new URL(url).hostname; } catch {}
        settings.bookmarks.push({
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            title: String(tab.title || fallbackTitle).trim().slice(0, 60) || fallbackTitle,
            url
        });
    }
    saveLinkCollections();
});
addBookmarkButton.addEventListener("click", () => openLinkEditor("bookmark"));
addShortcutButton.addEventListener("click", () => openLinkEditor("shortcut"));
cancelLinkButton.addEventListener("click", () => linkDialog.close());
linkForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!editingLink) return;
    const title = linkTitleInput.value.trim().slice(0, 60);
    const url = safeSavedUrl(linkUrlInput.value);
    if (!title) {
        linkDialogStatus.textContent = "Enter a name for this link.";
        linkTitleInput.focus();
        return;
    }
    if (!url) {
        linkDialogStatus.textContent = "Enter a valid http or https website address.";
        linkUrlInput.focus();
        return;
    }
    const collection = editingLink.kind === "bookmark" ? settings.bookmarks : settings.shortcuts;
    const limit = editingLink.kind === "bookmark" ? 100 : 40;
    const item = { id: editingLink.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`, title, url };
    const existingIndex = collection.findIndex(saved => saved.id === editingLink.id || saved.url === url);
    if (existingIndex >= 0) {
        item.id = collection[existingIndex].id;
        collection[existingIndex] = item;
    } else if (collection.length >= limit) {
        linkDialogStatus.textContent = `You can save up to ${limit} ${editingLink.kind === "bookmark" ? "bookmarks" : "shortcuts"}.`;
        return;
    } else {
        collection.push(item);
    }
    linkDialog.close();
    editingLink = null;
    saveLinkCollections();
});
deleteLinkButton.addEventListener("click", () => {
    if (!editingLink?.id) return;
    const key = editingLink.kind === "bookmark" ? "bookmarks" : "shortcuts";
    settings[key] = settings[key].filter(item => item.id !== editingLink.id);
    linkDialog.close();
    editingLink = null;
    saveLinkCollections();
});
adBlockButton.addEventListener("click", () => {
    settings.adBlockEnabled = settings.adBlockEnabled === false;
    saveSettings(settings);
    renderAdBlockSettings();
});
adBlockEnabledInput.addEventListener("change", saveAdBlockSettings);
adBlockAllowlistForm.addEventListener("submit", event => {
    event.preventDefault();
    addAllowedDomain(allowSiteInput.value);
});
allowSiteInput.addEventListener("input", () => allowSiteInput.setCustomValidity(""));
allowCurrentSiteButton.addEventListener("click", () => {
    const tab = activeTab();
    if (!tab || (tab.page !== "web" && !(tab.page === "settings" && tab.previousPage === "web"))) return;
    try { addAllowedDomain(new URL(tab.url).hostname); } catch {}
});
siteCompatibilityButton.addEventListener("click", () => {
    const tab = activeTab();
    if (!tab || (tab.page !== "web" && tab.page !== "error" && !(tab.page === "settings" && tab.previousPage === "web"))) return;
    let domain = "";
    const url = tab.page === "error" ? safeSavedUrl(tab.offlineError?.url) : safeSavedUrl(tab.url);
    try { domain = new URL(url).hostname; } catch {}
    if (!domain || !addAllowedDomain(domain)) return;
    tab.offlineError = null;
    tab.offlineFallbackUrl = "";
    tab.page = "web";
    tab.url = url;
    showPage("web");
    window.jupiterAPI.controlWebTab({ action: tab.hasWebContent ? "navigate" : "create", id: tab.id, url });
});
searchButton.addEventListener("click", () => performJupiterSearch(searchInput.value));
searchCouncilJumpButton.addEventListener("click", () => aiCouncilPanel.scrollIntoView({ behavior: "smooth", block: "start" }));
searchInput.addEventListener("keydown", event => {
    if (event.key === "Enter") performJupiterSearch(searchInput.value);
});

backButton.addEventListener("click", () => {
    const tab = activeTab();
    if (!tab) return;
    if (tab.page === "settings") {
        tab.page = tab.previousPage || "home";
        switchTab(tab.id);
    } else if ((tab.page === "web" || tab.page === "error") && tab.hasWebContent && tab.canGoBack) {
        tab.page = "web";
        showPage("web");
        window.jupiterAPI.controlWebTab({ action: "back", id: tab.id });
    } else if (tab.page !== "home") {
        tab.page = "home";
        showPage("home");
    }
});
forwardButton.addEventListener("click", () => {
    const tab = activeTab();
    if (tab && tab.hasWebContent && tab.canGoForward) {
        window.jupiterAPI.controlWebTab({ action: "forward", id: tab.id });
    }
});
reloadButton.addEventListener("click", () => {
    const tab = activeTab();
    if (tab && tab.page === "error" && tab.offlineError?.url) {
        retryFailedPage();
    } else if (tab && tab.hasWebContent && tab.page === "web") {
        window.jupiterAPI.controlWebTab({ action: "reload", id: tab.id });
    } else if (tab && tab.page === "search") performJupiterSearch(tab.query, false);
    else if (tab) showPage(tab.page);
});
settingsButton.addEventListener("click", showSettings);
codeEditorButton.addEventListener("click", openCodeEditor);
openCodeEditorButton.addEventListener("click", openCodeEditor);
let editorLivePreviewTimer = null;
codeEditorSource.addEventListener("input", () => {
    saveCodeEditorDraft();
    if (codeEditorLanguage.value === "text" || codeEditorLanguage.value === "json") codeEditorTextOutput.textContent = codeEditorSource.value;
    if (codeEditorLanguage.value === "json") updateJsonOutput();
    else if (["html", "css"].includes(codeEditorLanguage.value)) {
        clearTimeout(editorLivePreviewTimer);
        editorLivePreviewTimer = setTimeout(() => runCodeEditorPreview(), 300);
    }
});
codeEditorFilename.addEventListener("input", saveCodeEditorDraft);
codeEditorLanguage.addEventListener("change", () => {
    editorLanguageSources[lastEditorLanguage] = codeEditorSource.value.slice(0, 2 * 1024 * 1024);
    const nextLanguage = codeEditorLanguage.value;
    if (pythonRunId && !isPythonEditorLanguage(nextLanguage)) void stopPythonEditor();
    if (nativeRunId && !["c", "cpp", "java"].includes(nextLanguage)) void stopNativeEditor();
    if (editorDefaultNames.has(codeEditorFilename.value)) codeEditorFilename.value = defaultEditorFilename(nextLanguage);
    codeEditorSource.value = editorLanguageSources[nextLanguage] ?? starterTemplates[nextLanguage];
    lastEditorLanguage = nextLanguage;
    runCodeEditorPreview();
});
codeEditorRunButton.addEventListener("click", runCodeEditorAction);
codeEditorOpenButton.addEventListener("click", async () => {
    codeEditorOpenButton.disabled = true;
    let result;
    try { result = await window.jupiterAPI.openCodeEditorFile(); }
    catch (error) { result = { success: false, error: error.message }; }
    finally { codeEditorOpenButton.disabled = false; }
    if (!result?.success) {
        if (!result?.canceled) codeEditorStatus.textContent = result?.error || "Could not open that file.";
        return;
    }
    codeEditorFilename.value = result.name;
    const extension = result.name.split(".").pop().toLowerCase();
    let language = ({ htm: "html", html: "html", js: "javascript", mjs: "javascript", css: "css", json: "json", c: "c", h: "c", cpp: "cpp", cxx: "cpp", hpp: "cpp", java: "java", py: "python" })[extension] || "text";
    if (language === "python" && /^\s*import\s+pygame\b/m.test(result.content)) language = "pygame";
    codeEditorLanguage.value = language;
    lastEditorLanguage = language;
    editorLanguageSources[language] = result.content;
    codeEditorSource.value = result.content;
    saveCodeEditorDraft();
    runCodeEditorPreview();
    codeEditorStatus.textContent = `Opened ${result.name}.`;
});
codeEditorSaveButton.addEventListener("click", async () => {
    saveCodeEditorDraft();
    codeEditorSaveButton.disabled = true;
    let result;
    try { result = await window.jupiterAPI.saveCodeEditorFile(codeEditorFilename.value, codeEditorSource.value); }
    catch (error) { result = { success: false, error: error.message }; }
    finally { codeEditorSaveButton.disabled = false; }
    if (result?.success) {
        codeEditorFilename.value = result.name;
        saveCodeEditorDraft();
        codeEditorStatus.textContent = `Saved ${result.name}.`;
    } else if (!result?.canceled) {
        codeEditorStatus.textContent = result?.error || "Could not save that file.";
    }
});
codeEditorResetStarterButton.addEventListener("click", () => {
    const language = codeEditorLanguage.value;
    codeEditorSource.value = starterTemplates[language];
    editorLanguageSources[language] = codeEditorSource.value;
    if (editorDefaultNames.has(codeEditorFilename.value)) codeEditorFilename.value = defaultEditorFilename(language);
    saveCodeEditorDraft();
    runCodeEditorPreview();
    codeEditorSource.focus();
    codeEditorStatus.textContent = `Restored the ${language === "pygame" ? "Pygame" : language} starter.`;
});
codeEditorSource.addEventListener("keydown", event => {
    if (event.key === "Tab") {
        event.preventDefault();
        const start = codeEditorSource.selectionStart;
        const end = codeEditorSource.selectionEnd;
        codeEditorSource.setRangeText("    ", start, end, "end");
        saveCodeEditorDraft();
    }
});
cosmicModeButton.addEventListener("click", activateJupiterCosmicMode);
const moonFacts = [
    "Ganymede is the largest moon in the Solar System.",
    "Europa’s icy surface may hide a global ocean beneath it.",
    "Io is the most volcanically active world known in the Solar System.",
    "Callisto’s ancient surface is covered with impact craters."
];
moonFactButton.addEventListener("click", () => {
    easterEggMessage.textContent = moonFacts[Math.floor(Math.random() * moonFacts.length)];
});
let jupiterLogoClicks = 0;
let jupiterLogoClickTimer = null;
document.querySelector(".jupiter-logo")?.addEventListener("click", () => {
    jupiterLogoClicks += 1;
    clearTimeout(jupiterLogoClickTimer);
    jupiterLogoClickTimer = setTimeout(() => { jupiterLogoClicks = 0; }, 1800);
    if (jupiterLogoClicks >= 7) {
        jupiterLogoClicks = 0;
        activateJupiterCosmicMode();
        showJupiterToast("You found a hidden Jupiter surprise. Try about:jupiter.");
    }
});
restoreSessionOnStartupInput.checked = settings.restoreSessionOnStartup !== false;
restoreSessionOnStartupInput.addEventListener("change", () => {
    settings.restoreSessionOnStartup = restoreSessionOnStartupInput.checked;
    saveSettings(settings);
    scheduleBrowserSessionSave();
});
codeEditorSource.addEventListener("change", saveCodeEditorDraft);
profileButton.addEventListener("click", () => window.jupiterAPI.switchProfile());
const openGames = () => {
    const tab = activeTab() || createTab();
    tab.page = "games";
    tab.query = "";
    showPage("games");
};
gamesButton.addEventListener("click", openGames);
openGamesButton.addEventListener("click", openGames);

function loadRomEmulatorPaths() {
    try {
        const paths = JSON.parse(localStorage.getItem(ROM_EMULATOR_PATHS_KEY) || "{}");
        return paths && typeof paths === "object" && !Array.isArray(paths) ? paths : {};
    } catch {
        return {};
    }
}

function currentRomEmulator() {
    return String(loadRomEmulatorPaths()[romSystemSelect.value] || "");
}

async function refreshOptionalEmulatorManager() {
    const system = romSystemSelect.value;
    const supported = !BUILTIN_ROM_SYSTEMS.has(system);
    optionalEmulatorManager.hidden = !supported;
    if (!supported) return;
    const result = await window.jupiterAPI.getEmulatorManagerState();
    const installed = result?.success ? result.state?.[system] : null;
    const bundled = Boolean(installed?.bundled);
    const externalOnly = EXTERNAL_EMULATOR_SYSTEMS.has(system);
    openSwitchSetupButton.hidden = system !== "switch" || !installed?.installed;
    openXboxSetupButton.hidden = system !== "xbox" || (!installed?.installed && !currentRomEmulator());
    openPs2SetupButton.hidden = system !== "ps2" || !installed?.installed;
    openPs3SetupButton.hidden = system !== "ps3" || !installed?.installed;
    openPs3FirmwareFolderButton.hidden = system !== "ps3" || !installed?.installed;
    getEmulatorButton.hidden = bundled;
    installEmulatorArchiveButton.hidden = bundled || externalOnly;
    removeManagedEmulatorButton.hidden = !installed?.installed || bundled || externalOnly;
    getEmulatorButton.textContent = externalOnly ? "Official download page…" : "Get emulator";
    romLauncherNote.textContent = externalOnly
        ? `${romEmulatorHelpText()} Install it separately; Jupiter stores only its selected app path.`
        : `${romEmulatorHelpText()} ${bundled ? "The emulator program is bundled with Jupiter." : "Optional emulator files are stored in your Windows user profile, separate from Jupiter."}`;
    if (installed?.installed) {
        const paths = loadRomEmulatorPaths();
        paths[system] = installed.executable;
        localStorage.setItem(ROM_EMULATOR_PATHS_KEY, JSON.stringify(paths));
        romEmulatorPathInput.value = installed.executable;
        romEmulatorPathInput.title = installed.executable;
        launchRomButton.disabled = !selectedRomFile;
    }
}

function selectedRomEmulatorName() {
    switch (romSystemSelect.value) {
        case "ps2": return "PCSX2";
        case "ps3": return "RPCS3";
        case "ps4": return "shadPS4";
        case "ps5": return "KytyPS5";
        case "xbox": return "xemu";
        case "xbox360": return "Xenia Canary";
        case "3ds": return "Azahar";
        case "switch": return "Citron Neo";
        case "wii": return "Dolphin";
        default: return "emulator";
    }
}

function romEmulatorHelpText() {
    switch (romSystemSelect.value) {
        case "ps2": return "PCSX2 is included. Its BIOS setup is separate from Jupiter's PS1 BIOS picker. Extract your PS2 BIOS ZIP, then choose the BIOS folder in PCSX2 settings.";
        case "ps3": return "RPCS3 is bundled. To keep Jupiter smaller, PS3 firmware is selected from a local PUP file when needed. In RPCS3, use File → Install Firmware. Jupiter does not include games.";
        case "ps4": return "Choose the shadPS4 core shadPS4.exe (not a separate launcher). It is early-stage; use a locally dumped game folder or supported executable.";
        case "ps5": return "Choose kyty_emulator.exe. KytyPS5 is experimental with limited compatibility; select a game folder containing eboot.bin. A Vulkan 1.3 capable graphics driver is needed.";
        case "xbox": return "xemu is bundled and opens in its own window. Choose Open xemu setup to configure system files dumped from your own console in Tools → Settings, then select an Xbox disc ISO. Jupiter does not bundle BIOS, MCPX, HDD images, or games.";
        case "xbox360": return "Choose xenia_canary.exe from Xenia Canary's official Windows build, then choose a game ISO, XEX, GOD file, or extracted game folder. Xenia does not need Xbox 360 system files; game compatibility varies.";
        case "3ds": return "Choose Azahar.exe. Azahar needs a decrypted game backup; Jupiter passes the selected file to Azahar.";
        case "switch": return "Citron Neo opens the selected Switch game in its own window. It needs keys and firmware dumped from your own console.";
        case "wii": return "Choose Dolphin.exe. It opens the selected Wii game in a separate Dolphin window.";
        default: return "Choose a compatible emulator app.";
    }
}

function closeRomPlayer() {
    clearTimeout(romPlayerStatusTimer);
    romPlayerStatusTimer = null;
    window.jupiterAPI.setRomPlayerActive(false);
    romPlayerFrame.onload = null;
    romPlayerFrame.src = "about:blank";
    romPlayerWrap.hidden = true;
    closeRomPlayerButton.hidden = true;
    renderRomLauncher();
}

function renderRomLauncher() {
    const emulatorPath = currentRomEmulator();
    const builtIn = BUILTIN_ROM_SYSTEMS.has(romSystemSelect.value);
    const isPsx = romSystemSelect.value === "psx";
    psxBiosLabel.hidden = !isPsx;
    psxBiosPathInput.value = selectedPsxBiosName;
    romEmulatorLabel.hidden = builtIn;
    const emulatorName = selectedRomEmulatorName();
    romEmulatorPrompt.textContent = `${emulatorName} app`;
    romEmulatorPathInput.placeholder = `Choose ${emulatorName}`;
    romEmulatorPathInput.title = emulatorPath || romEmulatorHelpText();
    chooseRomEmulatorButton.textContent = `Choose ${emulatorName}…`;
    chooseRomFileButton.textContent = ["ps3", "ps4", "ps5", "xbox360"].includes(romSystemSelect.value) ? "Choose game file or folder…" : "Choose ROM…";
    romEmulatorPathInput.value = emulatorPath;
    launchRomButton.textContent = builtIn ? "▶ Play in Jupiter" : "▶ Open in emulator";
    launchRomButton.disabled = builtIn ? !selectedRomFile || !romPlayerWrap.hidden || (isPsx && !selectedPsxBiosFile) : !emulatorPath || !selectedRomFile;
    romLauncherNote.textContent = isPsx
        ? "The PlayStation core is built in. Select a PS1 BIOS dumped from your own console, then open a local game image or ZIP/RAR/7z archive. Your BIOS and game files stay on this PC."
        : BUILTIN_ROM_SYSTEMS.has(romSystemSelect.value)
            ? "Included homebrew ROMs run offline. Jupiter does not include console firmware or BIOS files."
        : `${romEmulatorHelpText()} Emulator availability is checked in Jupiter's emulator manager.`;
    refreshOptionalEmulatorManager();
}

async function loadBundledHomebrewGames() {
    const result = await window.jupiterAPI.getBundledHomebrewGames();
    bundledHomebrewGames = result?.success && Array.isArray(result.games) ? result.games : [];
    homebrewGameSelect.replaceChildren(new Option(
        bundledHomebrewGames.length ? "Choose a free built-in game…" : "No built-in games available",
        ""
    ));
    for (const game of bundledHomebrewGames) {
        const option = new Option(`${game.title} — ${game.description}`, game.id);
        homebrewGameSelect.append(option);
    }
}

romSystemSelect.addEventListener("change", () => {
    closeRomPlayer();
    homebrewGameSelect.value = "";
    selectedRomFile = null;
    selectedRomFileName = "";
    selectedRomDisplayName = "";
    selectedPsxBiosFile = "";
    selectedPsxBiosName = "";
    romLauncherStatus.textContent = BUILTIN_ROM_SYSTEMS.has(romSystemSelect.value)
        ? "Choose a ROM file to play it with Jupiter's built-in emulator."
        : `Choose ${selectedRomEmulatorName()} and a game file for this system.`;
    renderRomLauncher();
    if (romSystemSelect.value === "psx") {
        window.jupiterAPI.findPlaystationBios().then(result => {
            if (romSystemSelect.value !== "psx" || selectedPsxBiosFile || !result?.success) return;
            selectedPsxBiosFile = result.filePath;
            selectedPsxBiosName = result.fileName;
            romLauncherStatus.textContent = `Using bundled ${result.fileName}. Choose a PlayStation game file to continue.`;
            renderRomLauncher();
        }).catch(() => {});
    }
});
homebrewGameSelect.addEventListener("change", () => {
    const game = bundledHomebrewGames.find(entry => entry.id === homebrewGameSelect.value);
    if (!game) return;
    if (!romPlayerWrap.hidden) closeRomPlayer();
    romSystemSelect.value = game.system;
    selectedRomFile = game.filePath;
    selectedRomFileName = game.filename;
    selectedRomDisplayName = game.title;
    romLauncherStatus.textContent = `${game.title} is ready. Press Play in Jupiter to start.`;
    renderRomLauncher();
});
openHomebrewCreditsButton.addEventListener("click", async () => {
    const result = await window.jupiterAPI.openHomebrewCredits();
    if (!result?.success) romLauncherStatus.textContent = result?.error || "Could not open homebrew game credits.";
});
getEmulatorButton.addEventListener("click", async () => {
    const system = romSystemSelect.value;
    const name = selectedRomEmulatorName();
    romLauncherStatus.textContent = EXTERNAL_EMULATOR_SYSTEMS.has(system)
        ? `Opening ${name}'s official download page. Install it separately, then choose its .exe in Jupiter.`
        : `Opening ${name}'s official download page. Download its Windows x64 ZIP or 7z archive, then choose Install from archive…`;
    const result = await window.jupiterAPI.openEmulatorDownloads(system);
    if (!result?.success) romLauncherStatus.textContent = result?.error || `Could not open ${name}'s official page.`;
});
installEmulatorArchiveButton.addEventListener("click", async () => {
    const system = romSystemSelect.value;
    const name = selectedRomEmulatorName();
    romLauncherStatus.textContent = `Choose the official ${name} Windows x64 ZIP archive. Jupiter will extract it into your user profile; it will not run the archive.`;
    installEmulatorArchiveButton.disabled = true;
    try {
        const result = await window.jupiterAPI.installEmulatorArchive(system);
        if (result?.canceled) return;
        if (!result?.success) {
            romLauncherStatus.textContent = result?.error || `Could not install ${name}.`;
            return;
        }
        const paths = loadRomEmulatorPaths();
        paths[system] = result.executable;
        localStorage.setItem(ROM_EMULATOR_PATHS_KEY, JSON.stringify(paths));
        romLauncherStatus.textContent = `${name} is ready. Choose a game file to continue.`;
        renderRomLauncher();
    } finally {
        installEmulatorArchiveButton.disabled = false;
    }
});
removeManagedEmulatorButton.addEventListener("click", async () => {
    const system = romSystemSelect.value;
    const result = await window.jupiterAPI.removeManagedEmulator(system);
    if (result?.canceled) return;
    if (!result?.success) {
        romLauncherStatus.textContent = result?.error || "Could not remove the managed emulator.";
        return;
    }
    const paths = loadRomEmulatorPaths();
    delete paths[system];
    localStorage.setItem(ROM_EMULATOR_PATHS_KEY, JSON.stringify(paths));
    romLauncherStatus.textContent = `${selectedRomEmulatorName()} program files removed. Game files, keys, firmware, saves, and settings were kept.`;
    renderRomLauncher();
});
openEmulatorLicensesButton.addEventListener("click", async () => {
    const result = await window.jupiterAPI.openEmulatorLicenses();
    if (!result?.success) romLauncherStatus.textContent = result?.error || "Could not open emulator license information.";
});
openSwitchSetupButton.addEventListener("click", async () => {
    openSwitchSetupButton.disabled = true;
    romLauncherStatus.textContent = "Opening Citron Neo. Use Tools → Install Decryption Keys for your prod.keys, then Tools → Install Firmware for your dumped firmware ZIP.";
    try {
        const result = await window.jupiterAPI.openBundledEmulator("switch");
        if (!result?.success) romLauncherStatus.textContent = result?.error || "Could not open Citron Neo.";
    } finally {
        openSwitchSetupButton.disabled = false;
    }
});
openPs2SetupButton.addEventListener("click", async () => {
    openPs2SetupButton.disabled = true;
    romLauncherStatus.textContent = "Opening PCSX2 setup. Add a PS2 BIOS dumped from your own console; Jupiter does not include BIOS or games.";
    try {
        const result = await window.jupiterAPI.openBundledEmulator("ps2");
        if (!result?.success) romLauncherStatus.textContent = result?.error || "Could not open PCSX2.";
    } finally {
        openPs2SetupButton.disabled = false;
    }
});
openPs3SetupButton.addEventListener("click", async () => {
    openPs3SetupButton.disabled = true;
    romLauncherStatus.textContent = selectedPs3FirmwareName
        ? `Opening RPCS3. Install ${selectedPs3FirmwareName} using File → Install Firmware.`
        : "Opening RPCS3. Choose a local PUP file in Jupiter, then install it in RPCS3 using File → Install Firmware.";
    try {
        const result = await window.jupiterAPI.openBundledEmulator("ps3");
        if (!result?.success) romLauncherStatus.textContent = result?.error || "Could not open RPCS3.";
    } finally {
        openPs3SetupButton.disabled = false;
    }
});
openXboxSetupButton.addEventListener("click", async () => {
    romLauncherStatus.textContent = "Opening xemu setup. Configure the system files dumped from your own Xbox in Tools → Settings.";
    const result = await window.jupiterAPI.openRomEmulatorSetup("xbox", currentRomEmulator());
    if (!result?.success) romLauncherStatus.textContent = result?.error || "Could not open xemu setup.";
});
openPs3FirmwareFolderButton.addEventListener("click", async () => {
    const result = await window.jupiterAPI.selectPs3Firmware();
    if (result?.canceled) return;
    if (!result?.success) {
        romLauncherStatus.textContent = result?.error || "Could not choose a PS3 firmware file.";
        return;
    }
    selectedPs3FirmwareName = result.fileName;
    localStorage.setItem("jupiterPs3FirmwareName", result.fileName);
    localStorage.setItem("jupiterPs3FirmwarePath", result.filePath);
    romLauncherStatus.textContent = `Selected ${result.fileName}. Open RPCS3, choose File → Install Firmware, then select that PUP file.`;
});
chooseRomEmulatorButton.addEventListener("click", async () => {
    romLauncherStatus.textContent = `Choose ${selectedRomEmulatorName()} for this system. ${romEmulatorHelpText()}`;
    const result = await window.jupiterAPI.selectRomEmulator(romSystemSelect.value);
    if (result.canceled) return;
    if (!result.success) {
        romLauncherStatus.textContent = result.error || "Could not choose that emulator app.";
        return;
    }
    const paths = loadRomEmulatorPaths();
    paths[romSystemSelect.value] = result.filePath;
    localStorage.setItem(ROM_EMULATOR_PATHS_KEY, JSON.stringify(paths));
    romLauncherStatus.textContent = `Emulator selected: ${result.fileName}. Choose a game file to continue.`;
    renderRomLauncher();
});
chooseRomFileButton.addEventListener("click", async () => {
    const result = await window.jupiterAPI.selectRomFile(romSystemSelect.value);
    if (result.canceled) return;
    if (!result.success) {
        romLauncherStatus.textContent = result.error || "Could not choose that game file.";
        return;
    }
    selectedRomFile = result.filePath;
    selectedRomFileName = result.fileName;
    selectedRomDisplayName = result.fileName;
    homebrewGameSelect.value = "";
    romLauncherStatus.textContent = `Selected ${selectedRomDisplayName}. Choose ${BUILTIN_ROM_SYSTEMS.has(romSystemSelect.value) ? "Play in Jupiter" : "Open in emulator"} when ready.`;
    renderRomLauncher();
});
choosePsxBiosButton.addEventListener("click", async () => {
    const result = await window.jupiterAPI.selectPlaystationBios();
    if (result?.canceled) return;
    if (!result?.success) {
        romLauncherStatus.textContent = result?.error || "Could not choose that PlayStation BIOS.";
        return;
    }
    selectedPsxBiosFile = result.filePath;
    selectedPsxBiosName = result.fileName;
    romLauncherStatus.textContent = `Selected ${selectedPsxBiosName}. Choose a PlayStation game file to continue.`;
    renderRomLauncher();
});
launchRomButton.addEventListener("click", async () => {
    const system = romSystemSelect.value;
    if (!selectedRomFile) return;
    if (BUILTIN_ROM_SYSTEMS.has(system)) {
        launchRomButton.disabled = true;
        romLauncherStatus.textContent = "Preparing the built-in player…";
        try {
            const requests = [
                window.jupiterAPI.getRomPlayerUrl(),
                window.jupiterAPI.prepareRomForPlayback(system, selectedRomFile)
            ];
            if (system === "psx") requests.push(window.jupiterAPI.preparePlaystationBios(selectedPsxBiosFile));
            const [player, preparedRom, preparedBios] = await Promise.all(requests);
            if (!player?.success) throw new Error(player?.error || "Jupiter's built-in player is unavailable.");
            if (!preparedRom?.success) throw new Error(preparedRom?.error || "Could not open the selected game file.");
            if (system === "psx" && !preparedBios?.success) throw new Error(preparedBios?.error || "Could not prepare the PlayStation BIOS.");
            const playerUrl = new URL(player.url);
            // SkyEmu handles GB, GBC, and GBA. The separate embedded melonDS
            // page handles DS; PS1 runs directly in the game frame so status
            // and script errors do not depend on a nested-frame bridge.
            if (["gb", "gbc", "gba"].includes(system)) playerUrl.pathname = "/skyemu/index.html";
            const gameName = (system === "psx" ? preparedRom.gameName : selectedRomFileName) || preparedRom.gameName || "Game.gba";
            clearTimeout(romPlayerStatusTimer);
            romPlayerStatusTimer = null;
            romPlayerStatusReceived = false;
            window.jupiterAPI.setRomPlayerActive(true);
            romPlayerWrap.hidden = false;
            closeRomPlayerButton.hidden = false;
            playerUrl.searchParams.set("session", String(Date.now()));
            if (system === "psx") {
                playerUrl.pathname = "/psx.html";
                playerUrl.searchParams.set("game", preparedRom.url);
                playerUrl.searchParams.set("bios", preparedBios.url);
                playerUrl.searchParams.set("name", gameName);
                romPlayerFrame.onload = () => {
                    if (romPlayerStatusReceived) return;
                    romLauncherStatus.textContent = "PS1 player page opened. Waiting for the emulator to report its startup status…";
                    romPlayerStatusTimer = setTimeout(() => {
                        if (!romPlayerStatusReceived && !romPlayerWrap.hidden) {
                            romLauncherStatus.textContent = "The PS1 page opened, but Jupiter received no emulator status. The failure is inside PS1 startup; the ROM ZIP was read successfully.";
                        }
                    }, 10000);
                };
            } else {
                romPlayerFrame.onload = () => {
                    romPlayerFrame.contentWindow?.postMessage({
                        type: "jupiter-load-rom",
                        system,
                        gameUrl: preparedRom.url,
                        biosUrl: preparedBios?.url || "",
                        gameName
                    }, playerUrl.origin);
                    romLauncherStatus.textContent = `Loading ${selectedRomDisplayName || selectedRomFileName || "game"} in Jupiter…`;
                };
            }
            romPlayerFrame.src = playerUrl.href;
            romLauncherStatus.textContent = `Starting ${selectedRomDisplayName || selectedRomFileName || "game"}…`;
        } catch (error) {
            window.jupiterAPI.setRomPlayerActive(false);
            romLauncherStatus.textContent = error.message || "Could not start the built-in player.";
            renderRomLauncher();
        }
        return;
    }

    const emulatorPath = currentRomEmulator();
    if (!emulatorPath) return;
    launchRomButton.disabled = true;
    romLauncherStatus.textContent = "Opening the game…";
    const result = await window.jupiterAPI.launchRom(system, emulatorPath, selectedRomFile);
    romLauncherStatus.textContent = result.success
        ? result.message
        : result.error || "The emulator could not open that game.";
    renderRomLauncher();
});
closeRomPlayerButton.addEventListener("click", closeRomPlayer);
window.addEventListener("message", event => {
    if (event.source !== romPlayerFrame.contentWindow || event.data?.type !== "jupiter-player-status") return;
    romPlayerStatusReceived = true;
    clearTimeout(romPlayerStatusTimer);
    romPlayerStatusTimer = null;
    romLauncherStatus.textContent = event.data.message || "Jupiter Play is running.";
});
loadBundledHomebrewGames().catch(() => {
    homebrewGameSelect.replaceChildren(new Option("Could not load built-in games", ""));
});
renderRomLauncher();
function retryFailedPage() {
    const tab = activeTab();
    const url = safeSavedUrl(tab?.offlineError?.url);
    if (!tab || !url) return;
    tab.offlineError = null;
    tab.offlineFallbackUrl = "";
    navigateToURL(url);
}
retryPageErrorButton.addEventListener("click", retryFailedPage);
playGamesWhileWaitingButton.addEventListener("click", openGames);
edgeButton.addEventListener("click", async () => {
    const tab = activeTab();
    const url = tab && /^https?:\/\//i.test(tab.url || "")
        ? tab.url
        : "https://www.microsoft.com/edge";
    const result = await window.jupiterAPI.openInEdge(url);
    if (!result.success) console.error(result.error);
});
document.getElementById("newTab").addEventListener("click", () => createTab());

function selectedAiModels() {
    return loadAiModelSelection();
}

function updateAiRunButton() {
    const modelCount = selectedAiModels().length;
    runAiCouncilButton.disabled = !searchQuery || !aiCouncilConfigured ||
        modelCount < MIN_AI_COUNCIL_MODELS || modelCount > MAX_AI_COUNCIL_MODELS;
}

function loadAiModelSelection() {
    try {
        const selection = JSON.parse(localStorage.getItem(AI_MODEL_SELECTION_KEY) || "[]");
        return Array.isArray(selection) ? selection.filter(value => typeof value === "string") : [];
    } catch (error) {
        return [];
    }
}

function formatModelPrice(model) {
    if (model.free) return "Free · $0/M input and output";
    const format = price => `$${Number(price).toLocaleString(undefined, { maximumFractionDigits: 6 })}/M`;
    const requestPrice = Number(model.requestPrice || 0);
    const request = requestPrice > 0 ? ` · $${requestPrice.toFixed(6)}/request` : "";
    return `${format(model.promptPricePerMillion)} input · ${format(model.completionPricePerMillion)} output${request}`;
}

function renderAiModels() {
    aiModelList.replaceChildren();
    if (!aiCouncilConfigured || !availableAiModels.length) {
        updateAiRunButton();
        return;
    }

    const savedSelection = loadAiModelSelection();
    const query = aiModelSearch.value.trim().toLocaleLowerCase();
    const matches = availableAiModels.filter(model => {
        if (!aiShowPaidModels.checked && !model.free) return false;
        return !query || model.id.toLocaleLowerCase().includes(query) || model.name.toLocaleLowerCase().includes(query);
    });
    const showModels = matches.slice(0, 160);
    showModels.forEach(model => {
        const label = document.createElement("label");
        label.className = "ai-model-option";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.value = model.id;
        checkbox.checked = savedSelection.includes(model.id);
        checkbox.addEventListener("change", () => {
            const selected = selectedAiModels().filter(id => id !== model.id);
            if (checkbox.checked) selected.push(model.id);
            if (selected.length > MAX_AI_COUNCIL_MODELS) {
                checkbox.checked = false;
                aiCouncilStatus.textContent = `Choose no more than ${MAX_AI_COUNCIL_MODELS} models for each search.`;
            } else {
                localStorage.setItem(AI_MODEL_SELECTION_KEY, JSON.stringify(selected));
                aiCouncilStatus.textContent = `${selected.length} model${selected.length === 1 ? "" : "s"} selected. Choose ${MIN_AI_COUNCIL_MODELS}–${MAX_AI_COUNCIL_MODELS} to run the council.`;
            }
            updateAiRunButton();
        });
        const details = document.createElement("span");
        const name = document.createElement("span");
        name.className = "ai-model-name";
        name.textContent = model.name;
        const price = document.createElement("span");
        price.className = "ai-model-price";
        price.textContent = `${formatModelPrice(model)} · ${model.id}`;
        details.append(name, price);
        label.append(checkbox, details);
        aiModelList.appendChild(label);
    });

    if (matches.length > showModels.length) {
        const note = document.createElement("p");
        note.className = "ai-status";
        note.textContent = `Showing the first ${showModels.length} matches. Search by model name to narrow the list.`;
        aiModelList.appendChild(note);
    } else if (!matches.length) {
        const note = document.createElement("p");
        note.className = "ai-status";
        note.textContent = aiShowPaidModels.checked
            ? "No models match this search."
            : "No free models match. Turn on Include paid models to see the full catalog.";
        aiModelList.appendChild(note);
    }
    updateAiRunButton();
}

async function refreshAiCouncil() {
    aiCouncilStatus.textContent = "Checking your AI Council connection…";
    aiModelList.replaceChildren();
    try {
        const status = await window.jupiterAPI.getAiCouncilStatus();
        aiCouncilConfigured = Boolean(status?.configured);
        availableAiModels = Array.isArray(status?.models) ? status.models : [];
        aiSetupHelp.hidden = false;
        document.getElementById("aiCouncilInfo").textContent = aiCouncilConfigured
            ? "OpenRouter and the selected model providers receive your question and search snippets. For synthesis, Jupiter sends the model answers to the first responding model. Model pricing and free-tier limits can change; review the price labels before selecting paid models. Jupiter stores your key with the operating system's secure storage."
            : "Connect with an OpenRouter key to use cloud AI models. Jupiter Search itself stays keyless. Your question and search snippets go to the selected AI providers. Free model availability and limits vary; prices are shown in the list.";
        aiCouncilKeyInput.hidden = aiCouncilConfigured;
        document.querySelector(".ai-key-label").hidden = aiCouncilConfigured;
        saveAiCouncilKeyButton.hidden = aiCouncilConfigured;
        document.getElementById("openAiProviderKeys").hidden = aiCouncilConfigured;
        removeAiCouncilKeyButton.hidden = !aiCouncilConfigured;
        if (!aiCouncilConfigured) {
            aiCouncilStatus.textContent = status?.error || "Connect an OpenRouter API key to use AI models. Jupiter web search does not need one.";
            updateAiRunButton();
            return;
        }
        if (!availableAiModels.length) {
            aiCouncilStatus.textContent = status?.error || "Could not load the AI model list. Refresh and try again.";
            updateAiRunButton();
            return;
        }
        const availableIds = new Set(availableAiModels.map(model => model.id));
        const savedSelection = loadAiModelSelection().filter(id => availableIds.has(id)).slice(0, MAX_AI_COUNCIL_MODELS);
        aiShowPaidModels.checked = savedSelection.some(id => availableAiModels.some(model => model.id === id && !model.free));
        for (const model of availableAiModels.filter(model => model.free)) {
            if (savedSelection.length >= MIN_AI_COUNCIL_MODELS) break;
            if (!savedSelection.includes(model.id)) savedSelection.push(model.id);
        }
        localStorage.setItem(AI_MODEL_SELECTION_KEY, JSON.stringify(savedSelection));
        renderAiModels();
        aiCouncilStatus.textContent = `${availableAiModels.length.toLocaleString()} text models ready. Choose four to six. Free models are shown first; enable paid models to see their per-token prices.`;
    } catch (error) {
        aiCouncilConfigured = false;
        availableAiModels = [];
        aiCouncilStatus.textContent = error.message || "Could not connect to OpenRouter.";
        updateAiRunButton();
    }
}

async function runAiCouncil(query = searchQuery, results = currentSearchResults) {
    const requestId = ++aiRequestId;
    aiConsensus.hidden = true;
    aiResponses.replaceChildren();
    if (!aiCouncilConfigured) {
        aiCouncilStatus.textContent = "Connect an OpenRouter key to use AI. Jupiter Search continues to work without one.";
        updateAiRunButton();
        return;
    }
    const models = selectedAiModels();
    if (models.length < MIN_AI_COUNCIL_MODELS || models.length > MAX_AI_COUNCIL_MODELS) {
        aiCouncilStatus.textContent = `Choose ${MIN_AI_COUNCIL_MODELS}–${MAX_AI_COUNCIL_MODELS} AI models to run the council.`;
        updateAiRunButton();
        return;
    }

    runAiCouncilButton.disabled = true;
    aiCouncilStatus.textContent = `Asking ${models.length} models to analyze the same sources…`;
    try {
        const response = await window.jupiterAPI.collaborateWithAIs(query, results, models);
        if (requestId !== aiRequestId || query !== searchQuery) return;
        if (!response?.success) throw new Error(response?.error || "The AI Council could not answer.");

        for (const analysis of response.analyses || []) {
            const card = document.createElement("article");
            card.className = "ai-response-card";
            const heading = document.createElement("h4");
            heading.textContent = analysis.model;
            const answer = document.createElement("p");
            answer.className = "ai-answer-text";
            answer.textContent = analysis.answer || analysis.error || "No answer returned.";
            card.append(heading, answer);
            aiResponses.appendChild(card);
        }
        if (response.synthesis) {
            aiSynthesis.textContent = response.synthesis;
            aiConsensus.hidden = false;
        }
        const completed = (response.analyses || []).filter(item => item.answer).length;
        aiCouncilStatus.textContent = response.synthesis
            ? `${completed} models contributed; the council compared their answers.`
            : response.synthesisError || "Individual model answers are shown below.";
    } catch (error) {
        if (requestId !== aiRequestId || query !== searchQuery) return;
        aiCouncilStatus.textContent = error.message || "The AI Council could not complete this search.";
    } finally {
        if (requestId === aiRequestId) updateAiRunButton();
    }
}

async function refreshSearchIndexStatus() {
    try {
        const status = await window.jupiterAPI.getSearchIndexStatus();
        if (!status?.success) throw new Error(status?.error || "Could not read the Jupiter index.");
        indexStatus.textContent = status.pages
            ? `${status.pages.toLocaleString()} pages indexed across ${status.sites.length} site${status.sites.length === 1 ? "" : "s"}: ${status.sites.join(", ")}`
            : "No private pages indexed yet. Web search works without building this optional index.";
        if (!searchQuery && !status.pages) {
            searchStatus.textContent = "Search the web. No search API key or local index required.";
        }
    } catch (error) {
        indexStatus.textContent = error.message || "Could not read the Jupiter index.";
    }
}

function appendSearchResultSection(label, results, firstNumber = 1) {
    if (!results.length) return;
    const section = document.createElement("section");
    section.className = "search-result-section";
    if (label !== "Web results") {
        const sectionHeading = document.createElement("h2");
        sectionHeading.className = "search-section-title";
        sectionHeading.textContent = label;
        section.appendChild(sectionHeading);
    }
    for (const [index, result] of results.entries()) {
        const card = document.createElement("article");
        card.className = "search-result";
        let resultUrl;
        try { resultUrl = new URL(result.url); } catch {}
        const hostname = resultUrl?.hostname || result.source || "Website";
        const displayedPath = resultUrl ? `${resultUrl.pathname}${resultUrl.search}` : result.url;
        const site = document.createElement("div");
        site.className = "search-result-site";
        const favicon = document.createElement("span");
        favicon.className = "search-result-favicon";
        favicon.setAttribute("aria-hidden", "true");
        favicon.textContent = hostname.slice(0, 1).toLocaleUpperCase();
        const domain = document.createElement("span");
        domain.className = "search-result-domain";
        domain.textContent = hostname;
        site.append(favicon, domain);
        if (displayedPath && displayedPath !== "/") {
            const breadcrumb = document.createElement("span");
            breadcrumb.className = "search-result-breadcrumb";
            breadcrumb.textContent = `› ${displayedPath}`;
            site.appendChild(breadcrumb);
        }
        const sourceNumber = document.createElement("span");
        sourceNumber.className = "search-source-number";
        sourceNumber.textContent = `#${firstNumber + index}`;
        sourceNumber.title = `Search result ${firstNumber + index}`;
        site.appendChild(sourceNumber);
        const heading = document.createElement("h2");
        const link = document.createElement("a");
        link.href = "#";
        link.textContent = result.title;
        link.addEventListener("click", event => {
            event.preventDefault();
            navigateToURL(result.url);
        });
        heading.appendChild(link);
        const description = document.createElement("p");
        description.textContent = result.content || "";
        card.append(site, heading, description);
        section.appendChild(card);
    }
    searchResults.appendChild(section);
}

function appendSearchFallback(query) {
    const card = document.createElement("article");
    card.className = "search-result search-fallback-card";
    const heading = document.createElement("h2");
    heading.textContent = "Open Bing results";
    const description = document.createElement("p");
    description.textContent = "The free community search services could not be reached. Open the same search directly in Bing instead.";
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = `Search Bing for “${query}”`;
    link.addEventListener("click", event => {
        event.preventDefault();
        navigateToURL(`https://www.bing.com/search?q=${encodeURIComponent(query)}`);
    });
    card.append(heading, description, link);
    searchResults.appendChild(card);
}

async function performJupiterSearch(query = searchInput.value, resetPage = true) {
    query = query.trim();
    if (!query) return;
    searchQuery = query;
    if (resetPage) searchPage = 1;
    const requestId = ++searchRequestId;
    aiRequestId++;
    currentSearchResults = [];
    searchStatus.textContent = "Searching the web…";
    searchResults.replaceChildren();
    searchPagination.style.display = "none";
    aiResponses.replaceChildren();
    aiConsensus.hidden = true;
    try {
        const response = await window.jupiterAPI.search(searchQuery, searchPage);
        if (requestId !== searchRequestId) return;
        if (!response || !response.success) throw new Error(response?.error || "Local Jupiter Search is unavailable.");
        const results = Array.isArray(response.results) ? response.results : [];
        const localResults = Array.isArray(response.localResults) ? response.localResults : [];
        currentSearchResults = [...results, ...localResults].slice(0, 16);
        if (results.length) {
            const count = response.total > results.length ? `${response.total.toLocaleString()}+` : results.length.toLocaleString();
            searchStatus.textContent = `${count} web results for “${searchQuery}” · ${response.provider || "free web search"}`;
            appendSearchResultSection("Web results", results, (searchPage - 1) * 10 + 1);
        } else if (response.providerError) {
            searchStatus.textContent = response.providerError;
            appendSearchFallback(searchQuery);
        } else {
            searchStatus.textContent = `No web results for “${searchQuery}”.`;
        }
        appendSearchResultSection("Matches in your optional local index", localResults, (searchPage - 1) * 10 + 1);
        if (!results.length && localResults.length) {
            searchStatus.textContent = `${response.providerError || "No web results found."} Showing ${localResults.length} matching local page${localResults.length === 1 ? "" : "s"}.`;
        }
        searchPagination.style.display = response.hasNext || searchPage > 1 ? "flex" : "none";
        searchPageNumber.textContent = `Page ${searchPage}`;
        previousSearchPage.disabled = searchPage <= 1;
        nextSearchPage.disabled = !response.hasNext || searchPage >= 1000;
        if (!results.length && !localResults.length && !response.providerError) appendSearchFallback(searchQuery);
        runAiCouncil(searchQuery, currentSearchResults);
    } catch (error) {
        if (requestId !== searchRequestId) return;
        searchStatus.textContent = error.message || "Jupiter Search is unavailable.";
        appendSearchFallback(searchQuery);
        runAiCouncil(searchQuery, []);
    }
}

runAiCouncilButton.addEventListener("click", () => runAiCouncil(searchQuery));
window.jupiterAPI.onSearchIndexProgress(progress => {
    indexProgress.max = Math.max(1, Number(progress?.limit) || 120);
    indexProgress.value = Math.min(indexProgress.max, Number(progress?.visited) || 0);
    indexStatus.textContent = `Indexing ${progress?.host || "site"}: ${progress?.visited || 0}/${indexProgress.max} pages checked, ${progress?.indexed || 0} indexed · ${progress?.phase || "Working…"}`;
});
indexSiteForm.addEventListener("submit", async event => {
    event.preventDefault();
    const siteUrl = indexSeedUrl.value.trim();
    if (!siteUrl) return;
    indexSiteButton.disabled = true;
    cancelIndexButton.disabled = false;
    cancelIndexButton.hidden = false;
    indexProgress.hidden = false;
    indexProgress.value = 0;
    indexProgress.max = 120;
    indexStatus.textContent = "Preparing your local crawl…";
    try {
        const result = await window.jupiterAPI.indexSearchSite(siteUrl);
        if (!result?.success) throw new Error(result?.error || "Could not index this website.");
        const changed = (result.added || 0) + (result.updated || 0);
        indexProgress.value = indexProgress.max;
        indexSeedUrl.value = "";
        await refreshSearchIndexStatus();
        indexStatus.textContent = result.cancelled
            ? `Indexing stopped after checking ${result.visited} pages. ${changed} pages were added or refreshed; ${result.pages} total pages are indexed.`
            : `Finished checking ${result.visited} pages: ${result.added} added, ${result.updated} refreshed, ${result.failures} skipped or unavailable. Jupiter now has ${result.pages} pages indexed across ${result.sites.length} site${result.sites.length === 1 ? "" : "s"}.`;
        if (searchQuery) performJupiterSearch(searchQuery, false);
    } catch (error) {
        indexStatus.textContent = error.message || "Could not index this website.";
    } finally {
        indexProgress.hidden = true;
        cancelIndexButton.hidden = true;
        cancelIndexButton.disabled = false;
        indexSiteButton.disabled = false;
    }
});
cancelIndexButton.addEventListener("click", () => {
    cancelIndexButton.disabled = true;
    window.jupiterAPI.cancelSearchIndex();
});
refreshAiModelsButton.addEventListener("click", () => {
    aiCouncilReady = refreshAiCouncil();
});
aiModelSearch.addEventListener("input", renderAiModels);
aiShowPaidModels.addEventListener("change", () => {
    if (!aiShowPaidModels.checked) {
        const freeSelection = selectedAiModels().filter(id => availableAiModels.some(model => model.id === id && model.free));
        localStorage.setItem(AI_MODEL_SELECTION_KEY, JSON.stringify(freeSelection));
    }
    renderAiModels();
});
document.getElementById("openAiProviderKeys").addEventListener("click", async () => {
    const result = await window.jupiterAPI.openAiProviderKeys();
    if (!result?.success) aiCouncilStatus.textContent = result?.error || "Could not open OpenRouter.";
});
saveAiCouncilKeyButton.addEventListener("click", async () => {
    const key = aiCouncilKeyInput.value.trim();
    if (!key) {
        aiCouncilStatus.textContent = "Paste your OpenRouter API key to connect the AI Council.";
        aiCouncilKeyInput.focus();
        return;
    }
    saveAiCouncilKeyButton.disabled = true;
    aiCouncilStatus.textContent = "Checking the key and loading model choices…";
    try {
        const result = await window.jupiterAPI.saveAiCouncilKey(key);
        if (!result?.success) throw new Error(result?.error || "Could not connect the AI Council.");
        aiCouncilConfigured = true;
        availableAiModels = Array.isArray(result.models) ? result.models : [];
        aiCouncilKeyInput.value = "";
        await refreshAiCouncil();
        aiCouncilStatus.textContent = "Connected. Four free models are selected when available; review choices and prices below.";
        if (searchQuery) runAiCouncil(searchQuery, currentSearchResults);
    } catch (error) {
        aiCouncilStatus.textContent = error.message || "Could not connect the AI Council.";
    } finally {
        saveAiCouncilKeyButton.disabled = false;
    }
});
removeAiCouncilKeyButton.addEventListener("click", async () => {
    removeAiCouncilKeyButton.disabled = true;
    try {
        const result = await window.jupiterAPI.removeAiCouncilKey();
        if (!result?.success) throw new Error(result?.error || "Could not disconnect OpenRouter.");
        aiCouncilConfigured = false;
        availableAiModels = [];
        aiModelList.replaceChildren();
        aiResponses.replaceChildren();
        aiConsensus.hidden = true;
        aiCouncilStatus.textContent = "Disconnected. Jupiter Search will continue to work without AI.";
        updateAiRunButton();
        await refreshAiCouncil();
    } catch (error) {
        aiCouncilStatus.textContent = error.message || "Could not disconnect OpenRouter.";
    } finally {
        removeAiCouncilKeyButton.disabled = false;
    }
});
aiCouncilReady = refreshAiCouncil();
refreshSearchIndexStatus();

previousSearchPage.addEventListener("click", () => {
    if (searchPage > 1) {
        searchPage--;
        performJupiterSearch(searchQuery, false);
    }
});
nextSearchPage.addEventListener("click", () => {
    if (searchPage < 1000 && !nextSearchPage.disabled) {
        searchPage++;
        performJupiterSearch(searchQuery, false);
    }
});

document.addEventListener("keydown", event => {
    if (event.ctrlKey && event.key.toLowerCase() === "s" && activeTab()?.page === "editor") {
        event.preventDefault();
        codeEditorSaveButton.click();
    } else if (event.ctrlKey && event.key === "Enter" && activeTab()?.page === "editor") {
        event.preventDefault();
        runCodeEditorAction();
    } else if (event.ctrlKey && event.key.toLowerCase() === "l") {
        event.preventDefault();
        addressBar.focus();
        addressBar.select();
    } else if (event.ctrlKey && event.key.toLowerCase() === "t") {
        event.preventDefault();
        createTab();
    } else if (event.ctrlKey && event.key.toLowerCase() === "w") {
        event.preventDefault();
        if (activeTabId) closeTab(activeTabId);
    } else if (event.ctrlKey && event.key === "Tab" && tabs.length > 1) {
        event.preventDefault();
        const index = tabs.findIndex(tab => tab.id === activeTabId);
        switchTab(tabs[(index + 1) % tabs.length].id);
    }
});

const konamiSequence = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
let konamiPosition = 0;
document.addEventListener("keydown", event => {
    const pressed = event.key.toLowerCase();
    konamiPosition = pressed === konamiSequence[konamiPosition] ? konamiPosition + 1 : pressed === konamiSequence[0] ? 1 : 0;
    if (konamiPosition === konamiSequence.length) {
        konamiPosition = 0;
        activateJupiterCosmicMode();
    }
});

window.jupiterAPI.onShortcut(shortcut => {
    if (shortcut === "focus-address") {
        addressBar.focus();
        addressBar.select();
    } else if (shortcut === "new-tab") createTab();
    else if (shortcut === "close-tab" && activeTabId) closeTab(activeTabId);
    else if (shortcut === "reload") reloadButton.click();
    else if (shortcut === "back") backButton.click();
    else if (shortcut === "forward") forwardButton.click();
    else if (shortcut === "next-tab" && tabs.length > 1) {
        const index = tabs.findIndex(tab => tab.id === activeTabId);
        switchTab(tabs[(index + 1) % tabs.length].id);
    }
});
const recentPopupTabRequests = new Map();
window.jupiterAPI.onNewTabRequest(url => {
    if (!/^https?:\/\//i.test(url)) return;
    const key = new URL(url).href;
    const now = Date.now();
    if ((recentPopupTabRequests.get(key) || 0) > now) return;
    recentPopupTabRequests.set(key, now + 900);
    setTimeout(() => {
        if (recentPopupTabRequests.get(key) <= Date.now()) recentPopupTabRequests.delete(key);
    }, 950);
    createTab(key);
});

window.jupiterAPI.onWebTabEvent(event => {
    const tab = tabs.find(item => item.id === event?.id);
    if (!tab) return;

    if (event.type === "navigation") {
        if (safeSavedUrl(tab.url) !== safeSavedUrl(event.url)) trackerActivityByTab.delete(tab.id);
        tab.url = event.url;
        tab.canGoBack = Boolean(event.canGoBack);
        tab.canGoForward = Boolean(event.canGoForward);
        if (tab.id === activeTabId && tab.page === "web") addressBar.value = tab.url;
        renderTabs();
        updateNavigationButtons(tab.id === activeTabId ? tab : activeTab());
        if (tab.id === activeTabId) renderAdBlockSettings();
        if (tab.id === activeTabId) updateTrackerActivityIndicator();
    } else if (event.type === "history") {
        tab.canGoBack = Boolean(event.canGoBack);
        tab.canGoForward = Boolean(event.canGoForward);
        updateNavigationButtons(tab.id === activeTabId ? tab : activeTab());
    } else if (event.type === "title") {
        tab.title = event.title || (tab.url ? new URL(tab.url).hostname : "New Tab");
        renderTabs();
    } else if (event.type === "loading") {
        tab.isLoading = event.isLoading;
        if (tab.id === activeTabId) reloadButton.textContent = tab.isLoading ? "×" : "⟳";
    } else if (event.type === "back-unavailable" && tab.id === activeTabId) {
        tab.page = "home";
        showPage("home");
    } else if (event.type === "site-protection-blocked") {
        const safeCurrentUrl = safeSavedUrl(event.currentUrl);
        tab.url = safeCurrentUrl;
        tab.page = safeCurrentUrl ? "web" : "home";
        tab.title = safeCurrentUrl ? new URL(safeCurrentUrl).hostname : "New Tab";
        tab.isLoading = false;
        if (tab.id === activeTabId) {
            addressBar.value = safeCurrentUrl;
            showPage(tab.page);
        }
        renderTabs();
    } else if (event.type === "load-error") {
        console.warn("Page failed to load:", event.errorDescription, event.url);
        tab.offlineError = {
            message: event.errorDescription || "Jupiter could not connect to this page.",
            errorCode: event.errorCode,
            url: safeSavedUrl(event.url || tab.url),
            blockedRequests: Array.isArray(event.blockedRequests) ? event.blockedRequests.slice(0, 8) : []
        };
        tab.offlineFallbackUrl = tab.offlineError.url;
        tab.url = tab.offlineError.url || tab.url;
        tab.title = "Page didn’t load";
        const copy = describePageLoadError(tab.offlineError);
        pageError.dataset.errorType = copy.type;
        pageErrorIcon.textContent = copy.icon;
        pageErrorTitle.textContent = copy.title;
        pageErrorMessage.textContent = copy.message;
        pageErrorHost.textContent = copy.host ? `Website: ${copy.host}` : "";
        pageErrorSteps.replaceChildren(...copy.steps.map(step => {
            const item = document.createElement("li");
            item.textContent = step;
            return item;
        }));
        pageErrorCode.textContent = copy.technical;
        tab.page = "error";
        tab.isLoading = false;
        if (tab.id === activeTabId) {
            showPage("error");
            updateNavigationButtons(tab);
        }
        renderTabs();
    } else if (event.type === "load-success") {
        if (tab.offlineError) {
            tab.offlineError = null;
            tab.offlineFallbackUrl = "";
            if (tab.id === activeTabId) {
                if (tab.page === "error") {
                    tab.page = "web";
                    showPage("web");
                }
            }
        }
    } else if (event.type === "site-compatibility-retry") {
        const domain = normalizedAllowlistDomain(event.domain);
        if (domain && !settings.adBlockAllowlist.includes(domain)) {
            settings.adBlockAllowlist = [domain, ...settings.adBlockAllowlist].slice(0, 100);
            saveSettings(settings);
            renderAdBlockSettings();
        }
        tab.compatibilityAutoFixed = true;
        tab.compatibilityAutoFixedAt = Date.now();
        if (tab.id === activeTabId) renderSiteCompatibilityButton(tab);
        setTimeout(() => {
            tab.compatibilityAutoFixed = false;
            if (tab.id === activeTabId) renderSiteCompatibilityButton(tab);
        }, 5000);
    }
});

addBookmarkButton.disabled = true;
window.jupiterAPI.getProfileBookmarks().then(async result => {
    if (!result?.success) throw new Error(result?.error || "Could not load profile bookmarks.");
    if (result.exists) settings.bookmarks = result.bookmarks;
    else {
        // Migrate bookmarks saved by older Jupiter versions in the UI session.
        const migrated = await window.jupiterAPI.saveProfileBookmarks(settings.bookmarks);
        if (!migrated?.success) throw new Error(migrated?.error || "Could not migrate existing bookmarks.");
    }
}).catch(error => {
    console.error("Could not load profile bookmarks:", error);
}).finally(() => {
    profileBookmarksLoaded = true;
    addBookmarkButton.disabled = false;
    renderBookmarks();
    renderCurrentBookmarkButton();
});
renderShortcuts();
renderAdBlockSettings();
window.jupiterAPI.setAdBlockConfig({
    enabled: settings.adBlockEnabled !== false,
    autoSiteCompatibility: settings.autoSiteCompatibility !== false,
    siteProtectionEnabled: settings.siteProtectionEnabled !== false,
    allowlist: Array.isArray(settings.adBlockAllowlist) ? settings.adBlockAllowlist : []
});
window.jupiterAPI.getCurrentProfile().then(profile => {
    if (profile?.name) {
        profileButton.title = `Current profile: ${profile.name}. Click to switch or lock this profile.`;
        profileButton.setAttribute("aria-label", `Current profile: ${profile.name}. Click to switch or lock this profile.`);
    }
}).catch(() => {});
void restoreBrowserSession();
const relaunchUpdateButton = document.getElementById("relaunchUpdateButton");
const updateStatusText = document.getElementById("managedUpdateStatus");
const checkUpdatesButton = document.getElementById("checkManagedUpdates");
const restartUpdateButton = document.getElementById("restartManagedUpdate");
if (updateStatusText && checkUpdatesButton && restartUpdateButton) {
    const renderUpdateStatus = status => {
        if (!status?.state) return;
        updateStatusText.textContent = status.message || "Update status unavailable.";
        checkUpdatesButton.disabled = ["unavailable", "checking", "downloading", "ready"].includes(status.state);
        restartUpdateButton.disabled = status.state !== "ready";
    };
    window.jupiterAPI.onManagedUpdateStatus(renderUpdateStatus);
    void window.jupiterAPI.getManagedUpdateStatus().then(renderUpdateStatus).catch(() => {});
    checkUpdatesButton.addEventListener("click", async () => {
        checkUpdatesButton.disabled = true;
        try {
            const result = await window.jupiterAPI.checkManagedUpdates();
            if (!result?.success) throw new Error("Update check unavailable");
        } catch {
            updateStatusText.textContent = "Could not start the update check.";
            checkUpdatesButton.disabled = false;
        }
    });
    restartUpdateButton.addEventListener("click", async () => {
        restartUpdateButton.disabled = true;
        try {
            const result = await window.jupiterAPI.relaunchForManagedUpdate();
            if (result?.success) return;
        } catch {}
        restartUpdateButton.disabled = false;
        updateStatusText.textContent = "Could not restart for the update.";
    });
}
if (relaunchUpdateButton) {
    const showRelaunch = () => { relaunchUpdateButton.hidden = false; };
    window.jupiterAPI.onManagedUpdateReady(showRelaunch);
    void window.jupiterAPI.getManagedUpdateStatus().then(status => { if (status?.ready) showRelaunch(); }).catch(() => {});
    relaunchUpdateButton.addEventListener("click", async () => {
        relaunchUpdateButton.disabled = true;
        try {
            const result = await window.jupiterAPI.relaunchForManagedUpdate();
            if (result?.success) return;
        } catch {}
        relaunchUpdateButton.disabled = false;
    });
}
