
export async function onRequest(context) {
  const key = context.env.TMDB_API_KEY;

  if (!key) {
    return Response.json(
      { error: "Movie database is not configured" },
      { status: 500 }
    );
  }

  const url = new URL(
    "https://api.themoviedb.org/3/trending/movie/week"
  );

  url.searchParams.set("api_key", key);

  try {
    const response = await fetch(url);

    if (!response.ok) {
      return Response.json(
        { error: "Movie database request failed" },
        { status: response.status }
      );
    }

    const data = await response.json();

    return Response.json({
      results: data.results
    }, {
      headers: {
        "Cache-Control": "public, max-age=1800"
      }
    });
  } catch {
    return Response.json(
      { error: "Unable to load movies" },
      { status: 502 }
    );
  }
}
