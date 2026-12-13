import { useTrendingPosts } from "./hooks/useTrendingPosts.js";
import { useAutoRefresh } from "./hooks/useAutoRefresh.js";
import { usePostsStore } from "./store/postsStore.js";
import { CategoryFilter } from "./components/CategoryFilter.jsx";
import { RefreshControls } from "./components/RefreshControls.jsx";
import { PostList } from "./components/PostList.jsx";

export default function App() {
  const { load, categories } = useTrendingPosts();
  const isLoading = usePostsStore((s) => s.isLoading);
  const { paused, setPaused, countdown, triggerRefresh } = useAutoRefresh(load, 60000);

  return (
    <div className="min-h-screen bg-gray-950">
      <header className="sticky top-0 z-10 bg-gray-950/90 backdrop-blur border-b border-gray-800">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🔥</span>
            <div>
              <h1 className="text-xl font-bold text-white leading-none">SNS トレンド</h1>
              <p className="text-xs text-gray-500 mt-0.5">バズり投稿をリアルタイムキャッチアップ</p>
            </div>
          </div>
          <CategoryFilter categories={categories} />
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-4">
        <div className="mb-4">
          <RefreshControls paused={paused} setPaused={setPaused} countdown={countdown}
            onRefresh={triggerRefresh} isLoading={isLoading} />
        </div>
        <PostList />
      </main>

      <footer className="text-center py-8 text-xs text-gray-600">
        データソース: Reddit r/popular · r/all/top · 60秒ごとに自動更新
      </footer>
    </div>
  );
}
