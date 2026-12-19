import sharp from "sharp";

export interface OptimizeImageInput {
    buffer: Buffer;
    contentType: string;
    originalFilename?: string;
    maxDimension?: number;
    quality?: number;
}

export interface OptimizedImageOutput {
    buffer: Buffer;
    contentType: string;
    originalFilename: string;
}

const OPTIMIZABLE_IMAGE_TYPES = new Set([
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/webp",
    "image/gif",
]);

function toWebpFilename(filename = "upload"): string {
    const dotIndex = filename.lastIndexOf(".");
    const base = dotIndex > 0 ? filename.slice(0, dotIndex) : filename;
    return `${base}.webp`;
}

export async function optimizeUploadedImage(
    input: OptimizeImageInput
): Promise<OptimizedImageOutput> {
    const normalizedType = input.contentType.toLowerCase().trim();
    if (!OPTIMIZABLE_IMAGE_TYPES.has(normalizedType)) {
        return {
            buffer: input.buffer,
            contentType: input.contentType,
            originalFilename: input.originalFilename || "upload",
        };
    }

    const maxDimension = input.maxDimension ?? 1600;
    const quality = input.quality ?? 82;
    const isAnimated = normalizedType === "image/gif" || normalizedType === "image/webp";

    const pipeline = sharp(input.buffer, {
        animated: isAnimated,
        limitInputPixels: 40_000_000,
    }).rotate();

    const metadata = await pipeline.metadata();
    if (!metadata.width || !metadata.height) {
        throw new Error("INVALID_IMAGE_FILE");
    }

    const optimizedBuffer = await pipeline
        .resize({
            width: maxDimension,
            height: maxDimension,
            fit: "inside",
            withoutEnlargement: true,
        })
        .webp({
            quality,
            effort: 4,
        })
        .toBuffer();

    return {
        buffer: optimizedBuffer,
        contentType: "image/webp",
        originalFilename: toWebpFilename(input.originalFilename),
    };
}
