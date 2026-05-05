export default function RateBadge({ remaining, limit }) {
  if (remaining == null) return null;

  const pct = remaining / limit;
  const cls = pct < 0.1 ? ' crit' : pct < 0.3 ? ' warn' : '';

  return (
    <span className={'rate-badge' + cls}>
      API {remaining}/{limit}
    </span>
  );
}
