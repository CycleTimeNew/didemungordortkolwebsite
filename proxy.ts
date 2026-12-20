import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { findCategory } from "@/lib/blog-categories";

/**
 * Two jobs, each on its own paths:
 * - /blog/<slug>: answers 404 for a post that is not published. Pages stream,
 *   so a missing post found while rendering would still answer 200; the check
 *   has to happen here, before the page starts. Public pages stay static.
 * - /blog/kategori/<slug>: the same for a category that does not exist.
 * - /blog?q=...: marks blog searches as not for search results.
 * - /yonetim: keeps the admin session fresh.
 */
export async function proxy(request: NextRequest) {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return NextResponse.next();

  const { pathname } = request.nextUrl;
  if (pathname === "/blog") return blogSearch(request);
  if (pathname.startsWith("/blog/kategori/")) return checkCategory(request);
  if (pathname.startsWith("/blog/")) return checkPost(request, url, key);

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) response.cookies.set(name, value, options);
      },
    },
  });

  // Validates the token with the auth server and rotates it when needed.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && request.nextUrl.pathname !== "/yonetim/giris") {
    const login = request.nextUrl.clone();
    login.pathname = "/yonetim/giris";
    login.search = "";
    return NextResponse.redirect(login);
  }

  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

/*
 * The published slugs, kept for a few minutes. A slug that is not in the list
 * is looked up on its own before answering 404, so a post published a moment
 * ago opens straight away.
 */
const slugListAge = 5 * 60 * 1000;
let published: { slugs: Set<string>; at: number } | null = null;

async function readPosts(url: string, key: string, query: string): Promise<string[] | null> {
  try {
    const response = await fetch(`${url}/rest/v1/posts?select=slug&published=eq.true${query}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
    });
    if (!response.ok) return null;
    const rows = (await response.json()) as { slug: string }[];
    return rows.map((row) => row.slug);
  } catch {
    return null;
  }
}

async function checkPost(request: NextRequest, url: string, key: string) {
  let slug: string;
  try {
    slug = decodeURIComponent(request.nextUrl.pathname.slice("/blog/".length));
  } catch {
    return notFound(request);
  }

  if (!published || Date.now() - published.at > slugListAge) {
    const slugs = await readPosts(url, key, "");
    if (slugs) published = { slugs: new Set(slugs), at: Date.now() };
  }
  if (published?.slugs.has(slug)) return NextResponse.next();

  const match = await readPosts(url, key, `&slug=eq.${encodeURIComponent(slug)}&limit=1`);
  // When the database cannot be reached, let the page decide.
  if (match === null) return NextResponse.next();
  if (match.length > 0) {
    published?.slugs.add(slug);
    return NextResponse.next();
  }
  return notFound(request);
}

/*
 * A search on the blog (/blog?q=...) shows the same page as /blog, whose
 * canonical address is /blog; the header keeps each search's address out of
 * search results while its links are still followed.
 */
function blogSearch(request: NextRequest) {
  const response = NextResponse.next();
  if (request.nextUrl.searchParams.has("q")) response.headers.set("X-Robots-Tag", "noindex, follow");
  return response;
}

/** /blog/kategori/<slug>: 404 for anything but the eight categories. */
function checkCategory(request: NextRequest) {
  const slug = request.nextUrl.pathname.slice("/blog/kategori/".length);
  return findCategory(slug) ? NextResponse.next() : notFound(request);
}

/** Shows the site's "not found" page with a 404 status; the address in the browser stays the same. */
function notFound(request: NextRequest) {
  const target = request.nextUrl.clone();
  target.pathname = "/yazi-bulunamadi";
  target.search = "";
  return NextResponse.rewrite(target);
}

export const config = {
  matcher: ["/blog", "/blog/:slug", "/blog/kategori/:slug", "/yonetim", "/yonetim/:path*"],
};
