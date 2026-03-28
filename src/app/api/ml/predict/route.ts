import { NextResponse } from "next/server";
import { getFlaskServerUrl } from "../../../../lib/flaskServerUrl";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const res = await fetch(`${getFlaskServerUrl()}/predict`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    return NextResponse.json(
      { error: "Flask unreachable", detail: message },
      { status: 503 }
    );
  }
}
