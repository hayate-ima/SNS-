import axios from "axios";
import { computeTrendingScores } from "../utils/trendingScore.js";

const UA = process.env.REDDIT_USER_AGENT || "SNS-Catchup-App/1.0";

const CATEGORY_MAP = {
  gaming: "Gaming", pcgaming: "Gaming", leagueoflegends: "Gaming", games: "Gaming",
  nintendo: "Gaming", ps5: "Gaming", xbox: "Gaming",
  worldnews: "News", news: "News", politics: "News", europe: "News",
  science: "Science & Tech", space: "Science & Tech", technology: "Science & Tech",
  programming: "Science & Tech", machinelearning: "Science & Tech",
  funny: "Entertainment", memes: "Entertainment", aww: "Entertainment",
  videos: "Entertainment", movies: "Entertainment", television: "Entertainment", music: "Entertainment",
  sports: "Sports", nfl: "Sports", soccer: "Sports", nba: "Sports", formula1: "Sports",
  personalfinance: "Finance", investing: "Finance", stocks: "Finance",
  wallstreetbets: "Finance", cryptocurrency: "Finance", bitcoin: "Finance",
  askreddit: "Discussion", tifu: "Discussion", amitheasshole: "Discussion",
};

function getCategory(sub) {
  return CATEGORY_MAP[sub.toLowerCase()] || "Other";
}

function normalizePost(child) {
  const d = child.data;
  const thumb = d.thumbnail?.startsWith("http") ? d.thumbnail : null;
  return {
    id: d.id,
    title: d.title,
    subreddit: d.subreddit,
    category: getCategory(d.subreddit),
    url: d.url,
    thumbnail: thumb,
    score: d.score || 0,
    numComments: d.num_comments || 0,
    upvoteRatio: d.upvote_ratio || 0.5,
    author: `u/${d.author}`,
    createdUtc: d.created_utc,
    flair: d.link_flair_text || null,
    isVideo: d.is_video || false,
    permalink: `https://www.reddit.com${d.permalink}`,
  };
}

async function fetchSubreddit(path) {
  const res = await axios.get(`https://www.reddit.com${path}`, {
    headers: { "User-Agent": UA },
    timeout: 10000,
  });
  return res.data?.data?.children || [];
}

export async function fetchTrendingPosts() {
  const [popular, top] = await Promise.all([
    fetchSubreddit("/r/popular.json?limit=50"),
    fetchSubreddit("/r/all/top.json?t=day&limit=50"),
  ]);
  const seen = new Set();
  const unique = [];
  for (const child of [...popular, ...top]) {
    if (child.kind === "t3" && !seen.has(child.data.id)) {
      seen.add(child.data.id);
      unique.push(normalizePost(child));
    }
  }
  return computeTrendingScores(unique);
}

export function getCategories(posts) {
  const counts = {};
  for (const p of posts) counts[p.category] = (counts[p.category] || 0) + 1;
  return Object.entries(counts)
    .map(([label, count]) => ({ id: label.toLowerCase().replace(/\s+/g, "-"), label, count }))
    .sort((a, b) => b.count - a.count);
}
