export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams?.get("q");
    if (!query) {
      return Response.json({ error: "Query is required" }, { status: 400 });
    }
    const res = await fetch(
      `https://api.github.com/search/users?q=${query}&per_page=10`
    );

    if (!res.ok) {
      return Response.json(
        { error: "Failed to fetch users" },
        { status: res.status }
      );
    }

    const data = await res.json();

    return Response.json(data);
  } catch (error) {
    console.log(error);
    return Response.json({ error: "Something went wrong" }, { status: 500 });
  }
}
