import { create } from "zustand";

export const usePostsStore = create((set, get) => ({
  posts: [],
  lastUpdatedAt: null,
  isLoading: false,
  error: null,
  selectedCategory: null,
  sortOrder: "trending",
  newPostIds: [],

  setPosts: (posts) => {
    const existing = new Set(get().posts.map((p) => p.id));
    const newIds = posts.filter((p) => !existing.has(p.id)).map((p) => p.id);
    set({ posts, lastUpdatedAt: new Date().toISOString(), newPostIds: newIds });
  },
  setCategory: (cat) => set({ selectedCategory: cat }),
  setSortOrder: (order) => set({ sortOrder: order }),
  setLoading: (v) => set({ isLoading: v }),
  setError: (msg) => set({ error: msg }),
  markNewPostsSeen: () => set({ newPostIds: [] }),
}));
