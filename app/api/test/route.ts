import { NextRequest, NextResponse, userAgent } from "next/server";

export async function GET(request: NextRequest) {
  const agent = userAgent(request);

  return NextResponse.json(agent);
}
