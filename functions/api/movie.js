
export async function onRequest(context) {
  const key = context.env.TMDB_API_KEY;
  const id = new URL(context.request.url).searchParams.get("id");

  if (!key) {
    return Response.json({ error: "API not configured" }, { status: 500 });
  }

  if (!id || !/^\d+$/.test(id)) {
    return Response.json({ error: "Invalid movie ID" }, { status: 400 });
  }

  const url = new URL(
    `https://api.themoviedb.org/3/movie/${id}`
  );

  url.searchParams.set("api_key", key);
  url.searchParams.set("append_to_response", "credits,videos,watch/providers");

  try {
    const response = await fetch(url);

    if (!response.ok) {
      return Response.json({ error: "Movie not found" }, { status: response.status });
    }

    const movie = await response.json();

    return Response.json(movie, {
      headers: { "Cache-Control": "public, max-age=1800" }
    });
  } catch {
    return Response.json({ error: "Unable to retrieve movie" }, { status: 502 });
  }
}
