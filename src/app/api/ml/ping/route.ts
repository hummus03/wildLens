import { NextResponse } from "next/server";
import { getFlaskServerUrl } from "../../../../lib/flaskServerUrl";

export async function GET() {
  try {
    const res = await fetch(`${getFlaskServerUrl()}/ping`, { cache: "no-store" });
    const body = await res.text();
    return new NextResponse(body, { status: res.status });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return NextResponse.json(
      { error: "Flask unreachable", detail: message },
      { status: 503 }
    );
  }
}
