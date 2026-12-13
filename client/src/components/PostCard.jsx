import { TrendingScore } from "./TrendingScore.jsx";
import { MetricsBadge } from "./MetricsBadge.jsx";
import { usePostsStore } from "../store/postsStore.js";

const CAT_COLORS = {
  Gaming: "bg-purple-500/20 text-purple-300",
  News: "bg-blue-500/20 text-blue-300",
  "Science & Tech": "bg-cyan-500/20 text-cyan-300",
  Entertainment: "bg-pink-500/20 text-pink-300",
  Sports: "bg-green-500/20 text-green-300",
  Finance: "bg-yellow-500/20 text-yellow-300",
  Discussion: "bg-orange-500/20 text-orange-300",
  Other: "bg-gray-500/20 text-gray-300",
};

export function PostCard({ post }) {
  const newPostIds = usePostsStore((s) => s.newPostIds);
  const isNew = newPostIds.includes(post.id);

  return (
    <article className="relative bg-gray-900 border border-gray-800 rounded-xl p-4 hover:border-gray-600 transition-colors">
      {isNew && (
        <span className="absolute top-3 right-3 bg-sky-500 text-white text-xs px-2 py-0.5 rounded-full font-bold animate-pulse">NEW</span>
      )}
      <div className="flex gap-3">
        {post.thumbnail ? (
          <img src={post.thumbnail} alt="" className="w-16 h-16 object-cover rounded-lg flex-shrink-0 bg-gray-800"
            onError={(e) => { e.target.style.display = "none"; }} />
        ) : (
          <div className="w-16 h-16 rounded-lg bg-gray-800 flex items-center justify-center flex-shrink-0 text-2xl">
            {post.isVideo ? "🎬" : "📄"}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CAT_COLORS[post.category] || CAT_COLORS.Other}`}>
              {post.category}
            </span>
            <span className="text-xs text-gray-500">r/{post.subreddit}</span>
            <TrendingScore score={post.trendingScore} />
          </div>
          <a href={post.permalink} target="_blank" rel="noopener noreferrer"
            className="text-sm font-medium text-gray-100 hover:text-sky-400 line-clamp-2 leading-snug">
            {post.title}
          </a>
          <MetricsBadge score={post.score} numComments={post.numComments}
            upvoteRatio={post.upvoteRatio} createdUtc={post.createdUtc} />
          <p className="text-xs text-gray-600 mt-1">{post.author}</p>
        </div>
      </div>
    </article>
  );
}
