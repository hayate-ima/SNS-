import { Router } from "express";
import NodeCache from "node-cache";
import { fetchTrendingPosts, getCategories } from "../services/redditService.js";

const router = Router();
const cache = new NodeCache({ stdTTL: parseInt(process.env.CACHE_TTL_SECONDS || "60") });

const SORTS = {
  trending: (a, b) => b.trendingScore - a.trendingScore,
  score: (a, b) => b.score - a.score,
  comments: (a, b) => b.numComments - a.numComments,
  new: (a, b) => b.createdUtc - a.createdUtc,
};

async function getOrFetch() {
  const cached = cache.get("posts");
  if (cached) return { posts: cached, cached: true };
  const posts = await fetchTrendingPosts();
  cache.set("posts", posts);
  return { posts, cached: false };
}

router.get("/trending", async (req, res) => {
  try {
    const { posts, cached } = await getOrFetch();
    const limit = Math.min(parseInt(req.query.limit) || 25, 100);
    const { category, sort = "trending" } = req.query;
    let result = category
      ? posts.filter((p) => p.category.toLowerCase().replace(/\s+/g, "-") === category)
      : posts;
    result = [...result].sort(SORTS[sort] || SORTS.trending).slice(0, limit);
    res.json({ posts: result, meta: { fetchedAt: new Date().toISOString(), cached } });
  } catch (err) {
    console.error(err.message);
    res.status(502).json({ error: "Failed to fetch trending posts", detail: err.message });
  }
});

router.get("/categories", async (req, res) => {
  try {
    const { posts } = await getOrFetch();
    res.json({ categories: getCategories(posts) });
  } catch (err) {
    res.status(502).json({ error: "Failed to fetch categories" });
  }
});

router.get("/health", (req, res) => {
  res.json({ status: "ok", uptime: Math.floor(process.uptime()) });
});

export default router;
