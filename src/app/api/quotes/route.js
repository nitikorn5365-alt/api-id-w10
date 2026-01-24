import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://kimiquotes.pages.dev/api/quotes", {
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error("Failed to fetch from Kimi API");
    }

    const data = await res.json();

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching quotes" },
      { status: 500 }
    );
  }
}
