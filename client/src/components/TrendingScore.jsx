import { trendingColor, trendingBg } from "../utils/formatters.js";

export function TrendingScore({ score }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-xs font-bold ${trendingBg(score)}`}>
      <span className={trendingColor(score)}>🔥 {score.toFixed(1)}</span>
    </span>
  );
}
