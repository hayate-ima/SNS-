import { formatCount, fromNow } from "../utils/formatters.js";

export function MetricsBadge({ score, numComments, upvoteRatio, createdUtc }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400 mt-2">
      <span><span className="text-orange-400">▲</span> {formatCount(score)}</span>
      <span>💬 {formatCount(numComments)}</span>
      <span>👍 {Math.round(upvoteRatio * 100)}%</span>
      <span className="text-gray-500">{fromNow(createdUtc)}</span>
    </div>
  );
}
