import { useState } from 'react';
import { loadToken, saveToken } from '../api.js';
import { IconKey, IconCheck, IconAlert, IconEye, IconEyeOff } from '../icons.jsx';

export default function SettingsModal({ onClose, onSave }) {
  const [val, setVal]   = useState(loadToken);
  const [show, setShow] = useState(false);
  const hasToken = val.trim().length > 0;

  const save = () => {
    saveToken(val.trim());
    onSave(val.trim());
    onClose();
  };

  const clear = () => {
    setVal('');
    saveToken('');
    onSave('');
  };

  return (
    <div
      className="modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal">
        <h2>GitHub API Settings</h2>
        <p className="modal-sub">
          Unauthenticated requests are limited to 60/hour. Create a{' '}
          <a
            href="https://github.com/settings/tokens/new?scopes=read:user&description=ProfileCardGenerator"
            target="_blank"
            rel="noopener noreferrer"
          >
            Personal Access Token
          </a>{' '}
          with <code>read:user</code> scope to raise it to 5 000/hour.
        </p>

        <label className="field-label">
          <IconKey size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
          Personal Access Token
        </label>
        <div className="token-input-wrap">
          <input
            type={show ? 'text' : 'password'}
            placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            autoComplete="off"
            spellCheck="false"
          />
          <button
            className="token-eye"
            type="button"
            onClick={() => setShow(!show)}
            aria-label="Toggle visibility"
          >
            {show ? <IconEyeOff size={16} /> : <IconEye size={16} />}
          </button>
        </div>

        <div className={'token-info' + (hasToken ? ' has-token' : '')}>
          {hasToken
            ? <><IconCheck size={12} /> Token saved in localStorage</>
            : <><IconAlert size={12} /> No token — 60 req/hour limit</>
          }
        </div>

        <div className="modal-footer">
          {hasToken && (
            <button className="btn btn-ghost btn-sm" onClick={clear} style={{ flex: '0 0 auto' }}>
              Clear
            </button>
          )}
          <button className="btn btn-ghost" onClick={onClose} style={{ flex: 1 }}>Cancel</button>
          <button className="btn btn-primary" onClick={save} style={{ flex: 1 }}>Save</button>
        </div>
      </div>
    </div>
  );
}
