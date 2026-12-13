import { usePostsStore } from "../store/postsStore.js";

const SORTS = [
  { value: "trending", label: "🔥 トレンド" },
  { value: "score", label: "▲ スコア" },
  { value: "comments", label: "💬 コメント" },
  { value: "new", label: "🕐 新着" },
];

export function RefreshControls({ paused, setPaused, countdown, onRefresh, isLoading }) {
  const { sortOrder, setSortOrder, lastUpdatedAt } = usePostsStore();

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="flex bg-gray-800 rounded-lg p-1 gap-1">
        {SORTS.map((opt) => (
          <button key={opt.value} onClick={() => setSortOrder(opt.value)}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-colors ${sortOrder === opt.value ? "bg-gray-600 text-white" : "text-gray-400 hover:text-gray-200"}`}>
            {opt.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 ml-auto">
        {lastUpdatedAt && (
          <span className="text-xs text-gray-500 hidden sm:inline">
            更新: {new Date(lastUpdatedAt).toLocaleTimeString("ja-JP")}
          </span>
        )}
        <button onClick={() => setPaused((p) => !p)}
          className="text-xs px-3 py-1.5 rounded-lg bg-gray-800 text-gray-300 hover:bg-gray-700">
          {paused ? "▶ 再開" : "⏸ 停止"}
        </button>
        <button onClick={onRefresh} disabled={isLoading}
          className="text-xs px-3 py-1.5 rounded-lg bg-sky-700 text-white hover:bg-sky-600 disabled:opacity-50 flex items-center gap-1">
          {isLoading ? <span className="animate-spin">⟳</span> : <span>↻</span>}
          {paused ? "今すぐ更新" : `更新まで ${countdown}s`}
        </button>
      </div>
    </div>
  );
}
