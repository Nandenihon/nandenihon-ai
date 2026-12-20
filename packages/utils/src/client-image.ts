export interface BrowserImageCompressOptions {
    maxDimension?: number;
    quality?: number;
}

const SKIP_BROWSER_COMPRESSION_TYPES = new Set(["image/gif", "image/svg+xml"]);

const OPTIMIZABLE_HOST_SUFFIXES = [
    ".nandenihon.com",
    ".r2.dev",
];

const OPTIMIZABLE_EXACT_HOSTS = new Set([
    "nandenihon.com",
    "images.unsplash.com",
    "lh3.googleusercontent.com",
]);

export function shouldBypassImageOptimizer(src: string | null | undefined): boolean {
    if (!src) return false;
    const trimmed = src.trim();
    if (!trimmed || trimmed.startsWith("/")) {
        return false;
    }
    if (trimmed.startsWith("data:") || trimmed.startsWith("blob:")) {
        return true;
    }

    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
            return true;
        }
        const host = parsed.hostname.toLowerCase();
        if (OPTIMIZABLE_EXACT_HOSTS.has(host)) {
            return false;
        }
        if (OPTIMIZABLE_HOST_SUFFIXES.some((suffix) => host.endsWith(suffix))) {
            return false;
        }
        const configuredUploadBase = process.env.NEXT_PUBLIC_UPLOAD_BASE_URL;
        if (configuredUploadBase) {
            try {
                if (new URL(configuredUploadBase).hostname.toLowerCase() === host) {
                    return false;
                }
            } catch {
                // Ignore malformed env URL.
            }
        }
        return true;
    } catch {
        return false;
    }
}

function replaceExtension(filename: string, ext: string): string {
    const dotIndex = filename.lastIndexOf(".");
    const base = dotIndex > 0 ? filename.slice(0, dotIndex) : filename;
    return `${base}.${ext}`;
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const objectUrl = URL.createObjectURL(file);
        const img = new window.Image();
        img.onload = () => {
            URL.revokeObjectURL(objectUrl);
            resolve(img);
        };
        img.onerror = (error) => {
            URL.revokeObjectURL(objectUrl);
            reject(error);
        };
        img.src = objectUrl;
    });
}

function canvasToBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
    return new Promise((resolve) => {
        canvas.toBlob((blob) => resolve(blob), type, quality);
    });
}

export async function compressImageInBrowser(
    file: File,
    options: BrowserImageCompressOptions = {}
): Promise<File> {
    if (
        typeof window === "undefined" ||
        !file.type.startsWith("image/") ||
        SKIP_BROWSER_COMPRESSION_TYPES.has(file.type)
    ) {
        return file;
    }

    const maxDimension = options.maxDimension ?? 1600;
    const quality = options.quality ?? 0.82;

    try {
        const source =
            typeof createImageBitmap === "function"
                ? await createImageBitmap(file)
                : await loadImageElement(file);

        const srcWidth = source.width;
        const srcHeight = source.height;
        if (!srcWidth || !srcHeight) {
            if ("close" in source) source.close();
            return file;
        }

        const scale = Math.min(1, maxDimension / Math.max(srcWidth, srcHeight));
        const targetWidth = Math.max(1, Math.round(srcWidth * scale));
        const targetHeight = Math.max(1, Math.round(srcHeight * scale));

        if (scale === 1 && file.type === "image/webp" && file.size <= 250 * 1024) {
            if ("close" in source) source.close();
            return file;
        }

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
            if ("close" in source) source.close();
            return file;
        }

        ctx.drawImage(source, 0, 0, targetWidth, targetHeight);
        if ("close" in source) source.close();

        let blob = await canvasToBlob(canvas, "image/webp", quality);
        let ext = "webp";

        if (!blob || blob.type !== "image/webp") {
            blob = await canvasToBlob(canvas, "image/jpeg", quality);
            ext = "jpg";
        }

        if (!blob || (blob.size >= file.size && scale === 1)) {
            return file;
        }

        return new File([blob], replaceExtension(file.name, ext), {
            type: blob.type,
            lastModified: Date.now(),
        });
    } catch {
        return file;
    }
}
