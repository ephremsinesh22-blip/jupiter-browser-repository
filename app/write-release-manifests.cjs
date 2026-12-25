const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const root = path.dirname(__dirname);
const releaseDir = path.join(root, "release-assets");
const version = JSON.parse(fs.readFileSync(path.join(__dirname, "package.json"), "utf8")).version;
const releaseDate = new Date().toISOString();
const builds = [
    { key: "x64", installer: "JupiterBrowser-Setup.exe", package: "JupiterBrowser-x64.nsis.7z", manifest: "latest.yml" },
    { key: "arm64", installer: "JupiterBrowser-Setup-ARM64.exe", package: "JupiterBrowser-arm64.nsis.7z", manifest: "latest-arm64.yml" },
];

async function describeFile(name) {
    const filePath = path.join(releaseDir, name);
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        throw new Error(`Missing release file: ${filePath}`);
    }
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
        const installer = await describeFile(build.installer);
        console.log(`Checking ${build.key} package ${build.package}.`);
        const appPackage = await describeFile(build.package);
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
