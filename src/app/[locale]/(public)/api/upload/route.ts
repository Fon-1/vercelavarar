import crypto from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
	try {
		const { base64 } = await req.json();

		if (!base64) {
			return NextResponse.json(
				{ error: "Missing base64 data" },
				{ status: 400 }
			);
		}

		// Remove prefix like data:image/png;base64,
		const matches = base64.match(/^data:(image\/\w+);base64,(.+)$/);
		if (!matches) {
			return NextResponse.json(
				{ error: "Invalid base64 string" },
				{ status: 400 }
			);
		}

		const mimeType = matches[1]; // e.g. "image/png"
		const ext = mimeType.split("/")[1]; // png, jpg, etc
		const data = matches[2];

		// eslint-disable-next-line node/prefer-global/buffer
		const buffer = Buffer.from(data, "base64");

		// Generate unique filename
		const uniqueName = crypto.randomBytes(16).toString("hex"); // 32-char random string
		const filename = `${uniqueName}.${ext}`;

		// Save to /public/uploads
		const uploadDir = path.join(process.cwd(), "public", "uploads");
		await fs.mkdir(uploadDir, { recursive: true });

		const filePath = path.join(uploadDir, filename);
		await fs.writeFile(filePath, buffer);

		// Return public URL
		const url = `/uploads/${filename}`;
		return NextResponse.json({ success: true, url, filename });
	} catch (error: any) {
		console.log("error :", error);
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
