import { NextRequest, NextResponse } from "next/server";

const LAMBDA_ENDPOINT = process.env.NEXT_PUBLIC_LAMBDA_ENDPOINT || "";

export async function POST(request: NextRequest) {
    const body = await request.json();
    const endpoint = LAMBDA_ENDPOINT;

    const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });

    return new NextResponse(null, { status: response.ok ? 200 : 500 });
}
