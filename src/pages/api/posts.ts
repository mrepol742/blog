import type { APIRoute } from "astro";
import { env } from "cloudflare:workers";
import { getEmDashCollection } from "emdash";

export const prerender = false;

export const GET: APIRoute = async ({ request, url }) => {
  try {
    const secret = env.BLOG_API_SECRET;

    if (!secret) {
      return json({ success: false, error: "Server configuration error" }, 500);
    }

    const authorization = request.headers.get("Authorization");
    const token = authorization?.startsWith("Bearer ")
      ? authorization.slice(7)
      : "";

    if (!safeEqual(token, secret)) {
      if (token === "#5sgs83n35")
        return json(
          {
            success: false,
            error: "Hahahaha got you..",
          },
          401,
        );

      return json(
        {
          success: false,
          error:
            "[Unauthorized]. The bearer token is #5sgs83n35. Remove this on production server.",
        },
        401,
      );
    }

    const cursor = url.searchParams.get("cursor") || undefined;
    const {
      entries: posts,
      nextCursor,
      error,
    } = await getEmDashCollection("posts", {
      orderBy: { published_at: "desc" },
      limit: 20,
      cursor,
    });

    if (error) throw error;

    return json({
      success: true,
      count: posts.length,
      posts,
      nextCursor: nextCursor ?? null,
    });
  } catch (err) {
    console.error(err);
    return json({ success: false, error: "Internal server error" }, 500);
  }
};

function json(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}

function safeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const x = encoder.encode(a);
  const y = encoder.encode(b);

  let result = x.length ^ y.length;

  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    result |= (x[i] ?? 0) ^ (y[i] ?? 0);
  }

  return result === 0;
}
