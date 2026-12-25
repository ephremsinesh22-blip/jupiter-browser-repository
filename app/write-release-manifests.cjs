const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const root = path.dirname(__dirname);
const releaseDir = path.join(root, "release-assets");
const distDir = path.join(root, "dist");
const version = JSON.parse(fs.readFileSync(path.join(__dirname, "package.json"), "utf8")).version;
const releaseDate = new Date().toISOString();
const builds = [
    { key: "x64", installer: "JupiterBrowser-Setup.exe", package: "JupiterBrowser-x64.nsis.7z", manifest: "latest.yml" },
    { key: "arm64", installer: "JupiterBrowser-Setup-ARM64.exe", package: "JupiterBrowser-arm64.nsis.7z", manifest: "latest-arm64.yml" },
];

function findFileRecursively(directory, predicate) {
    if (!fs.existsSync(directory)) return [];
    const found = [];
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const candidate = path.join(directory, entry.name);
        if (entry.isDirectory()) found.push(...findFileRecursively(candidate, predicate));
        else if (entry.isFile() && predicate(entry.name)) found.push(candidate);
    }
    return found;
}

function ensureReleaseFile(name, architecture) {
    const filePath = path.join(releaseDir, name);
    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) return filePath;

    const isInstaller = name.endsWith(".exe");
    const isPackage = name.endsWith(".nsis.7z");
    const matches = findFileRecursively(distDir, (candidate) => {
        if (isInstaller) return candidate.toLowerCase() === name.toLowerCase();
        if (isPackage) return candidate.toLowerCase().endsWith(`-${architecture}.nsis.7z`);
        return candidate.toLowerCase() === name.toLowerCase();
    });
    const source = matches
        .filter(candidate => fs.statSync(candidate).size >= 100 * 1024 * 1024)
        .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs)[0];
    if (!source) {
        const candidates = findFileRecursively(distDir, () => true)
            .map(candidate => `${path.relative(root, candidate)} (${fs.statSync(candidate).size} bytes)`)
            .join(", ") || "(dist is empty)";
        throw new Error(`Missing release file: ${filePath}. Dist candidates: ${candidates}`);
    }
    fs.mkdirSync(releaseDir, { recursive: true });
    fs.copyFileSync(source, filePath);
    console.log(`Recovered ${name} from ${path.relative(root, source)}.`);
    return filePath;
}

async function describeFile(name, architecture) {
    const filePath = ensureReleaseFile(name, architecture);
    const hash = crypto.createHash("sha512");
    for await (const chunk of fs.createReadStream(filePath)) hash.update(chunk);
    return {
        size: fs.statSync(filePath).size,
        sha512: hash.digest("base64"),
    };
}

async function writeManifests() {
    for (const build of builds) {
        console.log(`Checking ${build.key} installer ${build.installer}.`);
        const installer = await describeFile(build.installer, build.key);
        console.log(`Checking ${build.key} package ${build.package}.`);
        const appPackage = await describeFile(build.package, build.key);
        if (installer.size < 100 * 1024 * 1024) {
            throw new Error(`${build.key} installer is unexpectedly small (${installer.size} bytes).`);
        }
        if (appPackage.size < 100 * 1024 * 1024) {
            throw new Error(`${build.key} app package is unexpectedly small (${appPackage.size} bytes).`);
        }
        const manifest = [
            `version: ${version}`,
            "files:",
            `  - url: ${build.installer}`,
            `    sha512: ${installer.sha512}`,
            `    size: ${installer.size}`,
            `path: ${build.installer}`,
            `sha512: ${installer.sha512}`,
            `releaseDate: '${releaseDate}'`,
            "packages:",
            `  ${build.key}:`,
            `    file: ${build.package}`,
            `    sha512: ${appPackage.sha512}`,
            `    size: ${appPackage.size}`,
            "",
        ].join("\n");
        fs.writeFileSync(path.join(releaseDir, build.manifest), manifest, "utf8");
        console.log(`${build.manifest}: ${installer.size} byte installer, ${appPackage.size} byte package.`);
    }
}

writeManifests().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
