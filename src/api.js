export function fmt(n) {
  if (!n && n !== 0) return '—';
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000)     return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'k';
  return String(n);
}

export function cleanUrl(url) {
  if (!url) return null;
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export function ensureHttps(url) {
  if (!url) return null;
  if (/^https?:\/\//.test(url)) return url;
  return 'https://' + url;
}

function getAuthHeaders(token) {
  const headers = { Accept: 'application/vnd.github+json' };
  if (token) headers['Authorization'] = 'Bearer ' + token;
  return headers;
}

const ENV_TOKEN = import.meta.env.VITE_GITHUB_TOKEN || '';

export function loadToken() {
  try { return localStorage.getItem('gh_pat') || ENV_TOKEN; }
  catch { return ENV_TOKEN; }
}

export function saveToken(t) {
  try {
    if (t) localStorage.setItem('gh_pat', t);
    else localStorage.removeItem('gh_pat');
  } catch { /* storage unavailable */ }
}

export async function fetchGitHubUser(username, token) {
  const headers = getAuthHeaders(token);
  const base = `https://api.github.com/users/${encodeURIComponent(username)}`;

  const [userRes, reposRes] = await Promise.all([
    fetch(base, { headers }),
    fetch(`${base}/repos?sort=stars&direction=desc&per_page=1&type=owner`, { headers }),
  ]);

  if (userRes.status === 404) {
    throw { type: 'not_found' };
  }
  if (userRes.status === 403 || userRes.status === 429) {
    const reset = userRes.headers.get('x-ratelimit-reset');
    throw { type: 'rate_limited', resetAt: reset ? new Date(reset * 1000) : null };
  }
  if (!userRes.ok) {
    throw { type: 'api_error', status: userRes.status };
  }

  const u = await userRes.json();
  const repos = reposRes.ok ? await reposRes.json() : [];
  const top = Array.isArray(repos) && repos.length > 0 ? repos[0] : null;

  return {
    handle:      u.login,
    name:        u.name || u.login,
    avatarUrl:   u.avatar_url,
    bio:         u.bio || null,
    followers:   u.followers,
    following:   u.following,
    repos:       u.public_repos,
    location:    u.location || null,
    website:     cleanUrl(u.blog),
    websiteHref: ensureHttps(u.blog),
    twitter:     u.twitter_username || null,
    company:     u.company ? u.company.replace(/^@/, '') : null,
    memberSince: new Date(u.created_at).getFullYear(),
    profileUrl:  u.html_url,
    topRepo: top ? { name: top.name, stars: top.stargazers_count, url: top.html_url } : null,
    rateLimit: {
      remaining: parseInt(userRes.headers.get('x-ratelimit-remaining') ?? '60'),
      limit:     parseInt(userRes.headers.get('x-ratelimit-limit')     ?? '60'),
    },
  };
}
