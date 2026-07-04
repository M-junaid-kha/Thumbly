import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json(
        { error: "URL is required." },
        { status: 400 }
      );
    }

    const response = await fetch(
      "https://social-download-all-in-one.p.rapidapi.com/v1/social/autolink",
      {
        method: "POST",
        headers: {
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
          "x-rapidapi-host":
            "social-download-all-in-one.p.rapidapi.com",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(
        {
          error: data.message || "Failed to fetch media.",
        },
        { status: response.status }
      );
    }

    return NextResponse.json({
      platform: data.source,
      title: data.title || "",
      author: data.author || data.unique_id || "",
      thumbnails: data.thumbnail
        ? [
            {
              name: "Original Thumbnail",
              size: "Original",
              url: data.thumbnail,
            },
          ]
        : [],
      media: data.medias || [],
      raw: data,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }
}