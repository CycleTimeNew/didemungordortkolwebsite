import { getPublishedPost } from "@/lib/posts";
import { isCoverShape, renderCover } from "@/lib/post-cover";

/** The cover picture of a published post, in one of three shapes; see lib/post-cover.tsx. */
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string; oran: string }> }) {
  const { slug, oran } = await params;
  if (!isCoverShape(oran)) return new Response("Bulunamadı", { status: 404 });

  const post = await getPublishedPost(slug);
  if (!post) return new Response("Bulunamadı", { status: 404 });

  return renderCover(post.title, oran);
}
