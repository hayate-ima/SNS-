import { PostCard } from "./PostCard.jsx";
import { usePostsStore } from "../store/postsStore.js";

export function PostList() {
  const { posts, isLoading, error, newPostIds, markNewPostsSeen } = usePostsStore();

  if (error) {
    return (
      <div className="text-center py-16 text-red-400">
        <p className="text-4xl mb-3">⚠️</p>
        <p className="font-medium">データの取得に失敗しました</p>
        <p className="text-sm text-gray-500 mt-1">{error}</p>
      </div>
    );
  }

  if (isLoading && posts.length === 0) {
    return (
      <div className="grid gap-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl p-4 animate-pulse">
            <div className="flex gap-3">
              <div className="w-16 h-16 bg-gray-800 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="h-3 bg-gray-800 rounded w-1/3" />
                <div className="h-4 bg-gray-800 rounded w-full" />
                <div className="h-4 bg-gray-800 rounded w-3/4" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500">
        <p className="text-4xl mb-3">📭</p>
        <p>投稿が見つかりませんでした</p>
      </div>
    );
  }

  return (
    <div>
      {newPostIds.length > 0 && (
        <button onClick={markNewPostsSeen}
          className="w-full mb-4 py-2 bg-sky-600/20 border border-sky-500/40 rounded-lg text-sky-400 text-sm font-medium hover:bg-sky-600/30 transition-colors">
          ✨ {newPostIds.length} 件の新着投稿 — クリックして確認
        </button>
      )}
      <div className="grid gap-3">
        {posts.map((post) => <PostCard key={post.id} post={post} />)}
      </div>
    </div>
  );
}
