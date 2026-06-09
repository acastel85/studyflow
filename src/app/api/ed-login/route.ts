import { NextRequest, NextResponse } from "next/server";

const ED_LOGIN_URL = "https://api.ecoledirecte.com/v3/login.awp";

export async function POST(request: NextRequest) {
  const body = await request.text();

  const response = await fetch(ED_LOGIN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      "User-Agent": request.headers.get("user-agent") ?? "Mozilla/5.0",
      "X-Token": request.headers.get("x-token") ?? "",
    },
    body,
  });

  const data = await response.json();

  return NextResponse.json(data, { status: response.status });
}
