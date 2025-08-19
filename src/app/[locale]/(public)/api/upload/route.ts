/* eslint-disable node/prefer-global/buffer */
import crypto from "node:crypto";
// import { promises as fs } from "node:fs";
// import path from "node:path";
// import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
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

		const matches = base64.match(/^data:(image\/\w+);base64,(.+)$/);
		if (!matches) {
			return NextResponse.json(
				{ error: "Invalid base64 string" },
				{ status: 400 }
			);
		}

		const mimeType = matches[1];
		const ext = mimeType.split("/")[1];
		const data = matches[2];

		const buffer = Buffer.from(data, "base64");

		const uniqueName = `${crypto.randomBytes(16).toString("hex")}.${ext}`;

		console.log(process.env.BLOB_READ_WRITE_TOKEN);
		// Upload to Vercel Blob storage
		const blob = await put(`uploads/${uniqueName}`, buffer, {
			access: "public",
			contentType: mimeType,
		});

		return NextResponse.json({
			success: true,
			url: blob.url,
			filename: uniqueName,
		});
	} catch (error: any) {
		console.error("error :", error);
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
