export function extractVideoId(url) {
  try {
    const parsed = new URL(url);

    if (parsed.searchParams.get("v")) {
      return parsed.searchParams.get("v");
    }

    if (parsed.hostname === "youtu.be") {
      return parsed.pathname.slice(1);
    }

    if (parsed.pathname.startsWith("/shorts/")) {
      return parsed.pathname.split("/")[2];
    }

    if (parsed.pathname.startsWith("/embed/")) {
      return parsed.pathname.split("/")[2];
    }

    return null;
  } catch {
    return null;
  }
}

export function getThumbnailUrls(videoId) {
  return [
    {
      name: "Maximum Resolution",
      size: "1280 × 720",
      url: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    },
    {
      name: "Standard",
      size: "640 × 480",
      url: `https://img.youtube.com/vi/${videoId}/sddefault.jpg`,
    },
    {
      name: "High Quality",
      size: "480 × 360",
      url: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    },
    {
      name: "Medium Quality",
      size: "320 × 180",
      url: `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`,
    },
    {
      name: "Default",
      size: "120 × 90",
      url: `https://img.youtube.com/vi/${videoId}/default.jpg`,
    },
  ];
}