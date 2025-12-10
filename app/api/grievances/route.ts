import { NextResponse } from "next/server";

export async function GET() {
  const res = await fetch("https://your-backend-url/grievances");
  const data = await res.json();
  return NextResponse.json(data);
}
