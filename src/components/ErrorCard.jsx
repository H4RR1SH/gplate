import { IconAlert, IconRefresh, IconKey } from '../icons.jsx';
import CardStrip from './CardStrip.jsx';

export default function ErrorCard({ handle, error, onRetry, onSettings }) {
  const isRateLimit = error?.type === 'rate_limited';
  const isNotFound  = error?.type === 'not_found';
  const isNetwork   = error?.type === 'network';

  let resetMsg = null;
  if (isRateLimit && error.resetAt) {
    const mins = Math.ceil((error.resetAt - Date.now()) / 60000);
    resetMsg = `Resets in ~${mins} min`;
  }

  return (
    <div className={'card fade-in' + (isRateLimit ? ' is-warn' : ' is-error')}>
      <CardStrip username={handle || '?'} statusLabel="error" />
      <div className="error-body">
        <div className={isRateLimit ? 'warn-icon' : 'error-icon'}>
          <IconAlert size={26} />
        </div>

        {isNotFound && (
          <>
            <h3>User not found</h3>
            <p>No GitHub profile matches <span className="badname">@{handle}</span></p>
            <p className="hint">→ check the spelling and try again</p>
          </>
        )}

        {isRateLimit && (
          <>
            <h3>Rate limit hit</h3>
            <p>
              The GitHub API allows 60 requests/hour without authentication.
              {resetMsg && ' ' + resetMsg + '.'}
            </p>
            <p style={{ marginTop: 4 }}>
              Add a <span className="code">Personal Access Token</span> for 5 000 req/hour.
            </p>
            <button className="btn btn-outline-accent btn-sm" style={{ marginTop: 4 }} onClick={onSettings}>
              <IconKey size={14} /> Configure token
            </button>
          </>
        )}

        {isNetwork && (
          <>
            <h3>Network error</h3>
            <p>Could not reach the GitHub API. Check your connection and try again.</p>
          </>
        )}

        {!isNotFound && !isRateLimit && !isNetwork && (
          <>
            <h3>Something went wrong</h3>
            <p>GitHub returned an unexpected error{error?.status ? ` (${error.status})` : ''}.</p>
          </>
        )}

        <div style={{ marginTop: 6 }}>
          <button className="btn btn-ghost btn-sm" onClick={onRetry}>
            <IconRefresh size={14} /> Try again
          </button>
        </div>
      </div>
    </div>
  );
}
