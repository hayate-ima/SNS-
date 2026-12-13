import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime.js";
import "dayjs/locale/ja.js";
dayjs.extend(relativeTime);
dayjs.locale("ja");

export const formatCount = (n) =>
  n >= 1_000_000 ? `${(n / 1_000_000).toFixed(1)}M` : n >= 1_000 ? `${(n / 1_000).toFixed(1)}k` : String(n);

export const fromNow = (unix) => dayjs.unix(unix).fromNow();

export const trendingColor = (s) => s >= 70 ? "text-green-400" : s >= 40 ? "text-yellow-400" : "text-red-400";
export const trendingBg = (s) => s >= 70 ? "bg-green-500/10 border-green-500/30" : s >= 40 ? "bg-yellow-500/10 border-yellow-500/30" : "bg-red-500/10 border-red-500/30";
