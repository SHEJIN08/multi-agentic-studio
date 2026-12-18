const API_URL = "https://en.wikipedia.org/w/api.php";

export async function searchWikipedia(query) {
  try {
    const url = new URL(API_URL);

    url.searchParams.set("action", "query");
    url.searchParams.set("list", "search");
    url.searchParams.set("srsearch", query);
    url.searchParams.set("format", "json");
    url.searchParams.set("srlimit", "3");

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Wikipedia search failed");
    }

    const data = await response.json();

    const results = await Promise.all(
      data.query.search.map(async (item) => {
        const summaryUrl =
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(item.title)}`;

        const summaryResponse = await fetch(summaryUrl);

        if (!summaryResponse.ok) return null;

        const summary = await summaryResponse.json();

        return {
          title: item.title,
          extract: summary.extract || item.snippet,
          url:
            summary.content_urls?.desktop?.page ||
            `https://en.wikipedia.org/wiki/${encodeURIComponent(item.title)}`
        };
      })
    );

    return results.filter(Boolean);

  } catch (error) {
    console.error("Wikipedia error:", error.message);
    return [];
  }
}