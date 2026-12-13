export function computeTrendingScores(posts) {
  const now = Date.now() / 1000;

  const velocities = posts.map((p) => {
    const ageHours = Math.max((now - p.createdUtc) / 3600, 0.1);
    return Math.log1p(p.score / ageHours);
  });
  const comments = posts.map((p) => Math.log1p(p.numComments));
  const scores = posts.map((p) => Math.log1p(p.score));

  const normalize = (arr) => {
    const min = Math.min(...arr);
    const max = Math.max(...arr);
    const range = max - min || 1;
    return arr.map((v) => (v - min) / range);
  };

  const nv = normalize(velocities);
  const nc = normalize(comments);
  const ns = normalize(scores);

  return posts.map((post, i) => ({
    ...post,
    velocity: Math.round(velocities[i] * 100) / 100,
    trendingScore:
      Math.round((nv[i] * 0.45 + nc[i] * 0.3 + (post.upvoteRatio || 0.5) * 0.15 + ns[i] * 0.1) * 1000) / 10,
  }));
}
