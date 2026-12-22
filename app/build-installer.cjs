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
    const outputRoot = path.join(rootDirectory, "dist");
    fs.mkdirSync(outputRoot, { recursive: true });
    const staging = fs.mkdtempSync(path.join(outputRoot, ".installer-build-"));
    const restorePowerShell = useAvailablePowerShell();
    try {
        const { build, Platform, Arch } = require("electron-builder");
        await build({
            projectDir: appDirectory,
            targets: Platform.WINDOWS.createTarget(["nsis"], Arch.x64),
            config: { directories: { output: staging }, publish: feed ? [{ provider: "generic", url: feed }] : null },
            publish: "never"
        });
    } finally { restorePowerShell(); }
    const name = "JupiterBrowser-Setup.exe";
    const installer = path.join(outputRoot, name);
    const releaseRoot = process.env.GITHUB_WORKSPACE ? path.join(process.env.GITHUB_WORKSPACE, "release-assets") : null;
    if (!fs.existsSync(path.join(staging, name))) throw new Error(`The installer was not created. Build files are in ${staging}.`);
    if (feed && (!fs.existsSync(path.join(staging, `${name}.blockmap`)) || !fs.existsSync(path.join(staging, "latest.yml")))) {
        throw new Error(`Update files were not created. Build files are in ${staging}.`);
    }
    for (const artifact of [name, `${name}.blockmap`, "latest.yml"]) {
        const source = path.join(staging, artifact);
        if (fs.existsSync(source)) {
            fs.copyFileSync(source, path.join(outputRoot, artifact));
            if (releaseRoot) {
                fs.mkdirSync(releaseRoot, { recursive: true });
                fs.copyFileSync(source, path.join(releaseRoot, artifact));
            }
        }
    }
    try { fs.rmSync(staging, { recursive: true, force: true, maxRetries: 5, retryDelay: 1000 }); }
    catch (error) { console.warn(`Could not remove build directory ${staging}: ${error.message}`); }
    console.log(`Created ${installer}`);
    if (!feed) console.log("This installer has no update feed. Set JUPITER_UPDATE_URL for an automatic update release.");
}

buildInstaller().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
