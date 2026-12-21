const MAX_ENTRIES = 4096;
const MAX_UNCOMPRESSED_BYTES = 1024 * 1024 * 1024;

function fail(message) {
    self.postMessage({ t: 3, error: String(message || "Invalid ZIP archive") });
    // EmulatorJS waits for the completion packet even when an archive fails.
    self.postMessage({ t: 1 });
}

async function inflateRaw(bytes) {
    if (typeof DecompressionStream !== "function") throw new Error("This browser runtime cannot inflate ZIP entries.");
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"));
    return new Uint8Array(await new Response(stream).arrayBuffer());
}

function safeEntryName(name) {
    const normalized = name.replaceAll("\\", "/").replace(/^\.\//, "");
    if (!normalized || normalized.startsWith("/") || /^[a-z]:/i.test(normalized)
        || normalized.split("/").some(part => part === "..")) {
        throw new Error("The ZIP contains an unsafe file path.");
    }
    return normalized;
}

async function extractZip(input) {
    const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
    if (bytes.byteLength < 22) throw new Error("The ZIP file is incomplete.");
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const minEnd = Math.max(0, bytes.byteLength - 22 - 0xffff);
    let end = -1;
    for (let offset = bytes.byteLength - 22; offset >= minEnd; offset -= 1) {
        if (view.getUint32(offset, true) !== 0x06054b50) continue;
        if (offset + 22 + view.getUint16(offset + 20, true) === bytes.byteLength) {
            end = offset;
            break;
        }
    }
    if (end < 0) throw new Error("Could not find the ZIP directory.");
    const disk = view.getUint16(end + 4, true);
    const directoryDisk = view.getUint16(end + 6, true);
    const diskEntries = view.getUint16(end + 8, true);
    const entryCount = view.getUint16(end + 10, true);
    const directorySize = view.getUint32(end + 12, true);
    const directoryOffset = view.getUint32(end + 16, true);
    if (disk || directoryDisk || diskEntries !== entryCount || entryCount === 0xffff
        || directorySize === 0xffffffff || directoryOffset === 0xffffffff) {
        throw new Error("Multi-disk and ZIP64 archives are not supported by this PS1 player.");
    }
    if (!entryCount || entryCount > MAX_ENTRIES || directoryOffset + directorySize > end) {
        throw new Error("The ZIP directory is invalid or too large.");
    }

    const decoder = new TextDecoder("utf-8");
    let cursor = directoryOffset;
    let totalOutput = 0;
    for (let i = 0; i < entryCount; i += 1) {
        if (cursor + 46 > directoryOffset + directorySize || view.getUint32(cursor, true) !== 0x02014b50) {
            throw new Error("Could not read the ZIP directory entry.");
        }
        const flags = view.getUint16(cursor + 8, true);
        const method = view.getUint16(cursor + 10, true);
        const compressedSize = view.getUint32(cursor + 20, true);
        const uncompressedSize = view.getUint32(cursor + 24, true);
        const nameLength = view.getUint16(cursor + 28, true);
        const extraLength = view.getUint16(cursor + 30, true);
        const commentLength = view.getUint16(cursor + 32, true);
        const localOffset = view.getUint32(cursor + 42, true);
        const next = cursor + 46 + nameLength + extraLength + commentLength;
        if (next > directoryOffset + directorySize || compressedSize === 0xffffffff
            || uncompressedSize === 0xffffffff || localOffset === 0xffffffff) {
            throw new Error("This ZIP entry uses unsupported ZIP64 sizes.");
        }
        const rawName = decoder.decode(bytes.subarray(cursor + 46, cursor + 46 + nameLength));
        const name = safeEntryName(rawName);
        cursor = next;
        if (name.endsWith("/")) continue;
        if (flags & 1) throw new Error("Password-protected ZIP archives are not supported.");
        if (method !== 0 && method !== 8) throw new Error(`Unsupported ZIP compression method for ${name}.`);
        totalOutput += uncompressedSize;
        if (totalOutput > MAX_UNCOMPRESSED_BYTES) throw new Error("The extracted disc is larger than the 1 GB PS1 limit.");
        if (localOffset + 30 > bytes.byteLength || view.getUint32(localOffset, true) !== 0x04034b50) {
            throw new Error(`The ZIP entry ${name} is damaged.`);
        }
        const dataOffset = localOffset + 30 + view.getUint16(localOffset + 26, true) + view.getUint16(localOffset + 28, true);
        const dataEnd = dataOffset + compressedSize;
        if (dataEnd > bytes.byteLength) throw new Error(`The ZIP entry ${name} is incomplete.`);
        const compressed = bytes.subarray(dataOffset, dataEnd);
        const output = method === 0 ? compressed.slice() : await inflateRaw(compressed);
        if (output.byteLength !== uncompressedSize) throw new Error(`The ZIP entry ${name} failed its size check.`);
        self.postMessage({ t: 2, file: name, size: output.byteLength, data: output }, [output.buffer]);
        self.postMessage({ t: 4, current: i + 1, total: entryCount, name });
    }
    self.postMessage({ t: 1 });
}

self.onmessage = event => {
    extractZip(event.data).catch(error => fail(error?.message || error));
};
