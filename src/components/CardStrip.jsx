export default function CardStrip({ username, statusLabel }) {
  const ts = new Date().toISOString().slice(0, 16).replace('T', ' ');

  return (
    <div className="card-strip">
      <span className="lights"><span /><span /><span /></span>
      <span className="strip-name">~/profile/{username || '…'}.card</span>
      <span className="spacer" />
      <span className="ts">{statusLabel} • {ts}</span>
    </div>
  );
}
