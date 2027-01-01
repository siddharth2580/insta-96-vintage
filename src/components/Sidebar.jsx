import { useState } from "react";

const PRIMARY_NAV = [
  { id: "home", label: "Home", badge: 0 },
  { id: "reels", label: "Reels", badge: 0 },
  { id: "messages", label: "Messages", badge: 2 },
  { id: "search", label: "Search", badge: 0 },
  { id: "notifications", label: "Notifications", badge: 0 },
  { id: "dashboard", label: "Dashboard", badge: 0 },
  { id: "profile", label: "Profile", badge: 0 },
];

const CREATE_NAV = [
  { id: "post", label: "Post" },
  { id: "live", label: "Live" },
];

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=160&q=80";

function NavIcon({ id, isActive }) {
  switch (id) {
    case "home":
      return isActive ? (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2.4 2.6 10.7a1.1 1.1 0 0 0 .73 1.92H5v7.88A1.5 1.5 0 0 0 6.5 22h3.75v-6.1c0-.97.78-1.75 1.75-1.75s1.75.78 1.75 1.75V22h3.75A1.5 1.5 0 0 0 19 20.5v-7.88h1.67a1.1 1.1 0 0 0 .73-1.92L12 2.4Z" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            d="M3.4 11.2 12 3.5l8.6 7.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 9.8V20.5h4.5v-5.5h3v5.5H18V9.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "reels":
      return (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5.2" />
          <path d="M3.4 8.6h17.2" />
          <path d="m8.2 3.4 3.1 5.2M14.1 3.4l3.1 5.2" />
          <path
            d="m10.4 12.1 4.6 2.75-4.6 2.75v-5.5Z"
            fill="currentColor"
            stroke="none"
          />
        </svg>
      );

    case "messages":
      return (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            d="M21.3 3.2 2.8 10.5c-.92.37-.87 1.69.08 1.97l4.95 1.46 1.88 5.75c.29.88 1.48 1.05 2 .27l2.63-4.02 4.95 3.58c.74.54 1.79.06 1.88-.85L22.6 4.4c.09-.88-.53-1.52-1.3-1.2Z"
            strokeLinejoin="round"
          />
          <path d="M7.8 13.9 21.7 3.7" strokeLinecap="round" />
        </svg>
      );

    case "search":
      return (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="6.8" />
          <path d="m16.2 16.2 4.8 4.8" strokeLinecap="round" />
        </svg>
      );

    case "notifications":
      return (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path
            d="M12 20.8s-8.4-5.2-8.4-11.4A4.9 4.9 0 0 1 12 5.9a4.9 4.9 0 0 1 8.4 3.5c0 6.2-8.4 11.4-8.4 11.4Z"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "dashboard":
      return (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
          <path
            d="M8.5 16.5v-4M12 16.5V8.5M15.5 16.5v-6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "post":
      return (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.95"
          aria-hidden="true"
        >
          <rect x="3" y="5" width="14.5" height="14.5" rx="3.2" />
          <circle
            cx="7.4"
            cy="9.4"
            r="1.25"
            fill="currentColor"
            stroke="none"
          />
          <path
            d="m4.5 17 4.2-4 2.8 2.5 2.4-2.1 2.1 2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M14.6 11.8 21 8.2v7.6l-6.4-3.6Z" strokeLinejoin="round" />
        </svg>
      );

    case "live":
      return (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
          <path
            d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7"
            strokeLinecap="round"
          />
          <path
            d="M5.7 5.7a8.9 8.9 0 0 0 0 12.6M18.3 5.7a8.9 8.9 0 0 1 0 12.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "more":
      return (
        <svg
          viewBox="0 0 24 24"
          className="ig-svg"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          aria-hidden="true"
        >
          <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Sidebar({
  activeTab = "home",
  onSelectTab,
  avatarUrl = DEFAULT_AVATAR,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSelect = (id) => {
    if (typeof onSelectTab === "function") {
      onSelectTab(id);
    }
  };

  return (
    <div className="ig-sidebar-slot">
      <aside
        className={`ig-sidebar ig-sidebar--icons ${isExpanded ? "is-expanded" : ""}`}
        aria-label="Primary navigation"
        onMouseEnter={() => setIsExpanded(true)}
        onMouseLeave={() => setIsExpanded(false)}
      >
        <div className="ig-brand-wrap">
          <button
            type="button"
            className="ig-brand-btn"
            aria-label="Instagram Home"
            onClick={() => handleSelect("home")}
          >
            <svg
              viewBox="0 0 24 24"
              className="ig-svg ig-svg--brand"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5.5" />
              <circle cx="12" cy="12" r="4.2" />
              <circle
                cx="17.4"
                cy="6.6"
                r="1.15"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </button>
        </div>

        <nav className="ig-nav-group">
          {PRIMARY_NAV.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-current={isActive ? "page" : undefined}
                className={`ig-nav-item ${isActive ? "is-active" : ""}`}
                onClick={() => handleSelect(item.id)}
              >
                <span className="ig-nav-icon-wrap">
                  {item.id === "profile" ? (
                    <img
                      src={avatarUrl}
                      alt="Profile"
                      className={`ig-nav-avatar ${isActive ? "is-active" : ""}`}
                    />
                  ) : (
                    <NavIcon id={item.id} isActive={isActive} />
                  )}

                  {item.badge > 0 ? (
                    <span
                      className="ig-nav-dot-badge"
                      aria-label={`${item.badge} unread`}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </span>

                <span className="ig-nav-text">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="ig-nav-bottom">
          <div className="ig-create-heading">Create new</div>

          {CREATE_NAV.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              className="ig-nav-item"
              onClick={() => handleSelect(item.id)}
            >
              <span className="ig-nav-icon-wrap">
                <NavIcon id={item.id} isActive={false} />
              </span>
              <span className="ig-nav-text">{item.label}</span>
            </button>
          ))}

          <button
            type="button"
            aria-label="More"
            className="ig-nav-item ig-nav-item--more"
            onClick={() => handleSelect("more")}
          >
            <span className="ig-nav-icon-wrap">
              <NavIcon id="more" isActive={false} />
            </span>
            <span className="ig-nav-text">More</span>
          </button>
        </div>
      </aside>
    </div>
  );
}
