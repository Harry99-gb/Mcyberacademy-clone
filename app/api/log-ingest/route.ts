import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs";
import { pipeline } from "stream";
import { promisify } from "util";

const pump = promisify(pipeline);

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get("file") as File;
        const logParams = formData.get("logParams");

        if (!file) {
            return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
        }

        // Define upload directory
        const uploadDir = path.join(process.cwd(), "uploaded_logs");

        // Ensure directory exists
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }

        const fileName = file.name;
        const filePath = path.join(uploadDir, fileName);

        // Convert the file to a Buffer and write it
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        await fs.promises.writeFile(filePath, buffer);

        console.log(`[API] File received and saved to: ${filePath}`);
        console.log(`[API] Log Params:`, logParams);

        return NextResponse.json({
            success: true,
            message: "File uploaded successfully",
            savedPath: filePath
        });

    } catch (error) {
        console.error("Upload handler error:", error);
        return NextResponse.json(
            { error: "Internal Server Error", details: error instanceof Error ? error.message : "Unknown" },
            { status: 500 }
        );
    }
}
