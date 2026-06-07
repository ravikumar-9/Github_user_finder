export async function GET(req: Request) {
    try {
      const { searchParams } = new URL(req.url);
      const username = searchParams.get("username");
  
      if (!username) {
        return Response.json(
          { error: "Username is required" },
          { status: 400 }
        );
      }
  
      const res = await fetch(
        `https://api.github.com/users/${username}`
      );
  
      if (!res.ok) {
        return Response.json(
          { error: "User not found" },
          { status: res.status }
        );
      }
  
      const data = await res.json();
  
      return Response.json(data);
    } catch (error) {
      return Response.json(
        { error: "Something went wrong" },
        { status: 500 }
      );
    }
  }