import CardStrip from './CardStrip.jsx';

export default function SkeletonCard({ handle }) {
  return (
    <div className="card skeleton fade-in">
      <CardStrip username={handle || '…'} statusLabel="loading" />
      <div className="sk sk-avatar" />
      <div className="sk sk-name" />
      <div className="sk sk-handle" />
      <div className="sk sk-bio" />
      <div className="sk sk-bio short" />
      <div className="sk-stats">
        <div className="sk sk-stat" />
        <div className="sk sk-stat" />
        <div className="sk sk-stat" />
      </div>
      <div className="sk sk-meta" />
      <div className="sk sk-repo" />
    </div>
  );
}
