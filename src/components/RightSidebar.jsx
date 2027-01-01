const DEFAULT_SUGGESTIONS = [
  {
    id: "tyler-brooks",
    username: "Tyler Brooks",
    subtitle: "Followed by alex.mercer",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=240&q=80",
    following: false,
  },
  {
    id: "hannah-cole",
    username: "Hannah Cole",
    subtitle: "Followed by noah.bennett",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
    following: false,
  },
  {
    id: "devon_hayes",
    username: "devon_hayes",
    subtitle: "Followed by noah.bennett",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=240&q=80",
    following: false,
  },
  {
    id: "caleb-turner",
    username: "Caleb Turner",
    subtitle: "Followed by noah.bennett",
    avatar:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=240&q=80",
    following: false,
  },
  {
    id: "maddie",
    username: "MADDIE",
    subtitle: "Followed by noah.bennett",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80",
    following: false,
  },
];

const FOOTER_LINKS = [
  "About",
  "Help",
  "Press",
  "API",
  "Jobs",
  "Privacy",
  "Terms",
  "Locations",
  "Language",
  "Meta Verified",
];

export default function RightSidebar({
  currentUser = {
    username: "ryan.keller",
    fullName: "Ryan Keller",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
  },
  suggestions = DEFAULT_SUGGESTIONS,
  onToggleFollow,
  onSwitchAccount,
  onSeeAll,
}) {
  return (
    <aside className="ig-right-rail" aria-label="Account and suggestions">
      <div className="ig-account-row">
        <div className="ig-account-info">
          <img
            src={currentUser.avatar}
            alt={currentUser.username}
            className="ig-account-avatar"
            loading="lazy"
          />
          <div className="ig-account-text">
            <span className="ig-account-username">{currentUser.username}</span>
            <span className="ig-account-fullname">{currentUser.fullName}</span>
          </div>
        </div>
        <button
          type="button"
          className="ig-text-btn"
          onClick={() => onSwitchAccount?.()}
        >
          Switch
        </button>
      </div>

      <div className="ig-suggestions-header">
        <span>Suggested for you</span>
        <button
          type="button"
          className="ig-see-all-btn"
          onClick={() => onSeeAll?.()}
        >
          See all
        </button>
      </div>

      <div className="ig-suggestions-list" role="list">
        {suggestions.map((user) => (
          <div key={user.id} className="ig-suggestion-row" role="listitem">
            <div className="ig-account-info">
              <img
                src={user.avatar}
                alt={user.username}
                className="ig-suggestion-avatar"
                loading="lazy"
              />
              <div className="ig-account-text">
                <span className="ig-account-username">{user.username}</span>
                <span className="ig-account-subtitle">{user.subtitle}</span>
              </div>
            </div>
            <button
              type="button"
              className={`ig-text-btn ${user.following ? "is-following" : ""}`}
              aria-pressed={user.following}
              onClick={() => onToggleFollow?.(user.id)}
            >
              {user.following ? "Following" : "Follow"}
            </button>
          </div>
        ))}
      </div>

      <footer className="ig-footer">
        <p className="ig-footer-links">{FOOTER_LINKS.join(" · ")}</p>
        <p className="ig-footer-copy">© 2026 INSTAGRAM FROM META</p>
      </footer>
    </aside>
  );
}
