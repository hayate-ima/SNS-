import { useEffect, useCallback, useState } from "react";
import { fetchTrending, fetchCategories } from "../api/reddit.js";
import { usePostsStore } from "../store/postsStore.js";

export function useTrendingPosts() {
  const { selectedCategory, sortOrder, setLoading, setError, setPosts } = usePostsStore();
  const [categories, setCategories] = useState([]);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTrending({ limit: 50, category: selectedCategory, sort: sortOrder });
      setPosts(data.posts);
    } catch (err) {
      setError(err.response?.data?.error || err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }, [selectedCategory, sortOrder, setLoading, setError, setPosts]);

  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    fetchCategories().then((d) => setCategories(d.categories || [])).catch(() => {});
  }, []);

  return { load, categories };
}
