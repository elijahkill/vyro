
export async function onRequest(context) {
  const key = context.env.TMDB_API_KEY;
  const requestUrl = new URL(context.request.url);
  const query = requestUrl.searchParams.get("q")?.trim();

  if (!key) {
    return Response.json(
      { error: "Movie database is not configured" },
      { status: 500 }
    );
  }

  if (!query || query.length < 2) {
    return Response.json(
      { results: [] },
      { status: 200 }
    );
  }

  if (query.length > 100) {
    return Response.json(
      { error: "Search query is too long" },
      { status: 400 }
    );
  }

  const url = new URL(
    "https://api.themoviedb.org/3/search/movie"
  );

  url.searchParams.set("api_key", key);
  url.searchParams.set("query", query);
  url.searchParams.set("include_adult", "false");
  url.searchParams.set("page", "1");

  try {
    const response = await fetch(url);

    if (!response.ok) {
      return Response.json(
        { error: "Movie search failed" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return Response.json(
      { results: data.results || [] },
      {
        headers: {
          "Cache-Control": "public, max-age=300"
        }
      }
    );
  } catch {
    return Response.json(
      { error: "Unable to search movies" },
      { status: 502 }
    );
  }
}
