import { NextRequest, NextResponse } from "next/server";
import { put } from "@vercel/blob";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("recording") as File;
    const sessionId = formData.get("sessionId") as string;

    if (!file || !sessionId) {
      return NextResponse.json(
        { error: "Missing recording file or sessionId" },
        { status: 400 }
      );
    }

    // Upload to Vercel Blob
    const fileName = `${sessionId}.webm`;
    const { url } = await put(fileName, file, {
      access: "public",
      addRandomSuffix: true, // Prevents overwriting and cache issues
    });

    return NextResponse.json({ success: true, recordingUrl: url });
  } catch (error) {
    console.error("Error uploading recording:", error);
    return NextResponse.json(
      { error: "Failed to upload recording" },
      { status: 500 }
    );
  }
}
