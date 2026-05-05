import { IconCheck } from '../icons.jsx';

export default function Toast({ show, message }) {
  return (
    <div className={'toast' + (show ? ' show' : '')}>
      <span className="ic"><IconCheck size={16} /></span>
      <span>{message}</span>
    </div>
  );
}
