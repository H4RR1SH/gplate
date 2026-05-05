export default function Examples({ onPick }) {
  const handles = ['torvalds', 'gaearon', 'sindresorhus'];

  return (
    <div className="examples">
      <span className="label">try →</span>
      {handles.map((u) => (
        <button key={u} className="chip" onClick={() => onPick(u)}>
          @{u}
        </button>
      ))}
    </div>
  );
}
