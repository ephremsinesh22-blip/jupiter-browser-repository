const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const appDirectory = __dirname;
const rootDirectory = path.dirname(appDirectory);
const releaseConfigFile = path.join(appDirectory, "release-config.json");
const releaseConfig = fs.existsSync(releaseConfigFile) ? JSON.parse(fs.readFileSync(releaseConfigFile, "utf8")) : {};
const feed = String(process.env.JUPITER_UPDATE_URL || releaseConfig.updateUrl || "").trim();

function useAvailablePowerShell() {
    if (process.platform !== "win32" || !spawnSync("powershell.exe", ["-NoProfile", "-Command", "exit 0"]).error) return () => {};
    if (spawnSync("pwsh.exe", ["-NoProfile", "-Command", "exit 0"]).error) return () => {};
    const collector = path.join(appDirectory, "node_modules", "app-builder-lib", "out", "node-module-collector", "nodeModulesCollector.js");
    const original = fs.readFileSync(collector, "utf8");
    const patched = original.replace('["powershell.exe", buildPowerShellEncodedArgs', '["pwsh.exe", buildPowerShellEncodedArgs');
    if (patched === original) throw new Error("Could not adapt the packaging tool to PowerShell 7.");
    fs.writeFileSync(collector, patched);
    return () => fs.writeFileSync(collector, original);
}

function updateVersion(file, version) {
    if (!fs.existsSync(file)) return;
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    data.version = version;
    if (data.packages?.[""]) data.packages[""].version = version;
    fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
}

async function buildInstaller() {
    process.env.PATH = `${path.dirname(process.execPath)}${path.delimiter}${process.env.PATH || ""}`;
    if (feed) {
        const url = new URL(feed);
        if (url.protocol !== "https:") throw new Error("JUPITER_UPDATE_URL must be an HTTPS address.");
    }
    const packageFile = path.join(appDirectory, "package.json");
    const current = JSON.parse(fs.readFileSync(packageFile, "utf8")).version;
    const parts = current.split(".").map(Number);
    if (parts.length !== 3 || parts.some(part => !Number.isInteger(part) || part < 0)) throw new Error("Expected a three-part version.");
    let version = current;
    if (!process.argv.includes("--keep-version")) {
        const runNumber = Number(process.env.GITHUB_RUN_NUMBER);
        const patch = parts[2] + (Number.isSafeInteger(runNumber) && runNumber > 0 ? runNumber : 1);
        version = `${parts[0]}.${parts[1]}.${patch}`;
    }
    for (const file of [
        packageFile,
        path.join(appDirectory, "package-lock.json"),
        path.join(rootDirectory, "package.json"),
        path.join(rootDirectory, "package-lock.json")
    ]) updateVersion(file, version);
    console.log(`Building Jupiter ${version}${feed ? " with an update feed" : " for local installation"}.`);
    const architecture = String(process.env.JUPITER_BUILD_ARCH || "x64").toLowerCase();
    if (!["x64", "arm64"].includes(architecture)) throw new Error(`Unsupported Windows build architecture: ${architecture}`);
    const outputRoot = path.join(rootDirectory, "dist");
    fs.mkdirSync(outputRoot, { recursive: true });
    const staging = fs.mkdtempSync(path.join(outputRoot, ".installer-build-"));
    const packageStaging = fs.mkdtempSync(path.join(outputRoot, ".update-package-build-"));
    const restorePowerShell = useAvailablePowerShell();
    try {
        const { build, Platform, Arch } = require("electron-builder");
        const buildConfig = (target, output, extraConfig = {}) => ({
            projectDir: appDirectory,
            targets: Platform.WINDOWS.createTarget([target], Arch[architecture]),
            config: {
                directories: { output },
                publish: feed ? [{ provider: "generic", url: feed }] : null,
                win: {
                    artifactName: architecture === "x64" ? "JupiterBrowser-Setup.${ext}" : "JupiterBrowser-Setup-ARM64.${ext}",
                    // The optional desktop emulator binaries currently bundled for Windows are x64-only.
                    ...(architecture === "arm64" ? { extraResources: [] } : {})
                },
                ...extraConfig
            },
            publish: "never"
        });
        await build(buildConfig("nsis", staging));

        // A regular NSIS build embeds its .nsis.7z payload in the offline installer
        // and deletes the temporary archive when packaging finishes. Build nsis-web
        // separately so electron-builder retains the same payload for auto-updates.
        await build(buildConfig("nsis-web", packageStaging, {
            nsisWeb: { artifactName: "JupiterBrowser-Update-Package-Carrier-" + architecture + ".${ext}" }
        }));
    } finally { restorePowerShell(); }
    const name = architecture === "x64" ? "JupiterBrowser-Setup.exe" : "JupiterBrowser-Setup-ARM64.exe";
    const installer = path.join(outputRoot, name);
    const releaseRoot = path.join(process.env.GITHUB_WORKSPACE || rootDirectory, "release-assets");
    if (!fs.existsSync(path.join(staging, name))) throw new Error(`The installer was not created. Build files are in ${staging}.`);
    if (fs.statSync(path.join(staging, name)).size < 100 * 1024 * 1024) {
        throw new Error(`The offline installer is unexpectedly small. Build files are in ${staging}.`);
    }
    const manifestName = architecture === "x64" ? "latest.yml" : "latest-arm64.yml";
    if (feed && (!fs.existsSync(path.join(staging, `${name}.blockmap`)) || !fs.existsSync(path.join(staging, "latest.yml")))) {
        throw new Error(`Update files were not created. Build files are in ${staging}.`);
    }
    const artifacts = [
        [name, name],
        [`${name}.blockmap`, `${name}.blockmap`],
        ["latest.yml", manifestName]
    ];
    const packageOutput = path.join(packageStaging, "nsis-web");
    const packageFiles = fs.existsSync(packageOutput)
        ? fs.readdirSync(packageOutput).filter(file => file.endsWith(".nsis.7z"))
        : [];
    const packagePattern = architecture === "x64" ? /-x64\.nsis\.7z$/i : /-arm64\.nsis\.7z$/i;
    const nsisPackageFile = packageFiles.find(file => packagePattern.test(file));
    if (!nsisPackageFile || fs.statSync(path.join(packageOutput, nsisPackageFile)).size < 100 * 1024 * 1024) {
        throw new Error(`The ${architecture} update package is missing or unexpectedly small. Package build files are in ${packageStaging}.`);
    }
    artifacts.push([path.join(packageOutput, nsisPackageFile), `JupiterBrowser-${architecture}.nsis.7z`]);
    fs.mkdirSync(releaseRoot, { recursive: true });
    for (const [sourceName, destinationName] of artifacts) {
        const source = path.isAbsolute(sourceName) ? sourceName : path.join(staging, sourceName);
        if (fs.existsSync(source)) {
            fs.copyFileSync(source, path.join(outputRoot, destinationName));
            fs.copyFileSync(source, path.join(releaseRoot, destinationName));
        }
    }
    console.log(`Release assets staged in ${releaseRoot}: ${fs.readdirSync(releaseRoot).join(", ") || "(empty)"}`);
    try { fs.rmSync(staging, { recursive: true, force: true, maxRetries: 5, retryDelay: 1000 }); }
    catch (error) { console.warn(`Could not remove build directory ${staging}: ${error.message}`); }
    try { fs.rmSync(packageStaging, { recursive: true, force: true, maxRetries: 5, retryDelay: 1000 }); }
    catch (error) { console.warn(`Could not remove package build directory ${packageStaging}: ${error.message}`); }
    console.log(`Created ${installer}`);
    if (!feed) console.log("This installer has no update feed. Set JUPITER_UPDATE_URL for an automatic update release.");
}

buildInstaller().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
