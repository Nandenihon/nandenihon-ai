import { NextRequest, NextResponse } from "next/server";
import { optimizeUploadedImage } from "@repo/utils/image-optimize";
import { getContentTypeFromFilename, sanitizeUploadFolder, uploadFileToR2 } from "@repo/utils/r2-upload";
import { COOKIE_NAME, verifyToken } from "@/app/lib/auth";

export const runtime = "nodejs";

const MAX_FILE_SIZE = Number(process.env.UPLOAD_MAX_FILE_SIZE || 8 * 1024 * 1024);
const ALLOWED_IMAGE_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
]);

export function GET() {
    return NextResponse.json(
        { error: "Method not allowed. Use POST multipart/form-data to upload files." },
        {
            status: 405,
            headers: { Allow: "POST" },
        }
    );
}

export async function POST(request: NextRequest) {
    try {
        const token = request.cookies.get(COOKIE_NAME)?.value;
        const session = token ? await verifyToken(token) : null;
        if (!session || session.role === "student" || session.role === "pre_student") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const formData = await request.formData();
        const file = formData.get("file");
        const folder = sanitizeUploadFolder(formData.get("folder"));

        if (!(file instanceof File) || file.size === 0) {
            return NextResponse.json(
                { error: "Pilih file gambar terlebih dahulu" },
                { status: 400 }
            );
        }

        if (file.size > MAX_FILE_SIZE) {
            return NextResponse.json(
                { error: `Ukuran file terlalu besar. Maksimal ${Math.floor(MAX_FILE_SIZE / 1024 / 1024)}MB` },
                { status: 400 }
            );
        }

        const detectedType = (file.type || getContentTypeFromFilename(file.name)).toLowerCase();
        if (!ALLOWED_IMAGE_TYPES.has(detectedType)) {
            return NextResponse.json(
                { error: "Format gambar harus JPG, PNG, WebP, atau GIF" },
                { status: 400 }
            );
        }

        const rawBuffer = Buffer.from(await file.arrayBuffer());
        const optimized = await optimizeUploadedImage({
            buffer: rawBuffer,
            contentType: detectedType,
            originalFilename: file.name,
            maxDimension: 1600,
            quality: 82,
        });

        const upload = await uploadFileToR2({
            buffer: optimized.buffer,
            contentType: optimized.contentType,
            folder,
            originalFilename: optimized.originalFilename,
        });

        return NextResponse.json({
            success: true,
            storage: upload.storage,
            bucket: upload.bucket,
            filename: upload.filename,
            key: upload.key,
            pathname: upload.pathname,
            url: upload.publicUrl,
            size: upload.size,
            originalSize: file.size,
            type: upload.contentType,
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (message === "INVALID_IMAGE_FILE") {
            return NextResponse.json(
                { error: "File gambar rusak atau tidak valid" },
                { status: 400 }
            );
        }

        console.error("Error uploading file:", error);
        return NextResponse.json(
            { error: "Gagal mengunggah gambar", details: message },
            { status: 500 }
        );
    }
}
