import { fmt } from '../api.js';
import {
  IconUsers, IconHeart, IconRepo, IconMapPin,
  IconLink, IconAt, IconStar, IconCalendar, IconGitHub,
} from '../icons.jsx';
import CardStrip from './CardStrip.jsx';

function Stat({ icon, num, label }) {
  return (
    <div className="stat">
      <span className="ic">{icon}</span>
      <span className="num">{num}</span>
      <span className="lbl">{label}</span>
    </div>
  );
}

export default function ProfileCard({ user }) {
  return (
    <div className="card fade-in">
      <CardStrip username={user.handle} statusLabel="ok" />

      <div className="profile-head">
        <div className="avatar-ring">
          <div className="avatar">
            <img src={user.avatarUrl} alt={user.name} loading="lazy" />
          </div>
        </div>
        <div className="name-line">
          <h2>{user.name}</h2>
          <div className="handle">@{user.handle}</div>
        </div>
        {user.bio && <p className="bio">"{user.bio}"</p>}
      </div>

      <div className="stats">
        <Stat icon={<IconUsers size={16} />} num={fmt(user.followers)} label="Followers" />
        <Stat icon={<IconHeart size={16} />} num={fmt(user.following)} label="Following" />
        <Stat icon={<IconRepo  size={16} />} num={fmt(user.repos)}     label="Repos"     />
      </div>

      {(user.location || user.website || user.twitter || user.company) && (
        <div className="meta-rows">
          {user.location && (
            <div className="meta-row">
              <span className="ic"><IconMapPin size={14} /></span>
              <span>{user.location}</span>
            </div>
          )}
          {user.website && (
            <div className="meta-row">
              <span className="ic"><IconLink size={14} /></span>
              <a href={user.websiteHref} target="_blank" rel="noopener noreferrer">
                {user.website}
              </a>
            </div>
          )}
          {user.twitter && (
            <div className="meta-row">
              <span className="ic"><IconAt size={14} /></span>
              <a
                href={'https://twitter.com/' + user.twitter}
                target="_blank"
                rel="noopener noreferrer"
              >
                @{user.twitter}
              </a>
            </div>
          )}
          {user.company && (
            <div className="meta-row">
              <span className="ic"><IconUsers size={14} /></span>
              <span>{user.company}</span>
            </div>
          )}
        </div>
      )}

      {user.topRepo && (
        <div className="repo-pill">
          <div className="left">
            <span className="ic"><IconRepo size={14} /></span>
            <span className="rname">
              <a href={user.topRepo.url} target="_blank" rel="noopener noreferrer">
                {user.handle}/<b>{user.topRepo.name}</b>
              </a>
            </span>
          </div>
          <span className="stars">
            <IconStar size={12} />
            {fmt(user.topRepo.stars)}
          </span>
        </div>
      )}

      <div className="card-foot">
        <span>
          <IconCalendar size={12} style={{ verticalAlign: '-2px', marginRight: 6 }} />
          Member since {user.memberSince}
        </span>
        <a href={user.profileUrl} target="_blank" rel="noopener noreferrer">
          <IconGitHub size={12} /> github.com/{user.handle}
        </a>
      </div>
    </div>
  );
}
