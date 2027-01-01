import { useState } from "react";

const RECENT_CHATS = [
  {
    id: "zuck",
    name: "zuck",
    preview: "Big year ahead!",
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: "tyler",
    name: "Tyler Brooks",
    preview: "Drop the repo link",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "hannah",
    name: "Hannah Cole",
    preview: "Looks super clean!",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80",
  },
];

export default function MessagesDock() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`ig-msg-dock ${isOpen ? "is-open" : ""}`}>
      {isOpen && (
        <div
          className="ig-msg-panel"
          role="dialog"
          aria-label="Messages drawer"
        >
          <div className="ig-msg-panel-header">
            <span>Messages</span>
            <button
              type="button"
              className="ig-msg-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close messages"
            >
              ✕
            </button>
          </div>
          <div className="ig-msg-list">
            {RECENT_CHATS.map((chat) => (
              <div key={chat.id} className="ig-msg-item">
                <img
                  src={chat.avatar}
                  alt={chat.name}
                  className="ig-msg-avatar"
                />
                <div>
                  <p className="ig-msg-name">{chat.name}</p>
                  <p className="ig-msg-preview">{chat.preview}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        className="ig-msg-pill"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        <span className="ig-msg-pill-left">
          <svg
            viewBox="0 0 24 24"
            className="ig-msg-svg"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            aria-hidden="true"
          >
            <path
              d="M21.3 3.2 2.8 10.5c-.92.37-.87 1.69.08 1.97l4.95 1.46 1.88 5.75c.29.88 1.48 1.05 2 .27l2.63-4.02 4.95 3.58c.74.54 1.79.06 1.88-.85L22.6 4.4c.09-.88-.53-1.52-1.3-1.2Z"
              strokeLinejoin="round"
            />
            <path d="M7.8 13.9 21.7 3.7" strokeLinecap="round" />
          </svg>
          <span>Messages</span>
        </span>
        <span className="ig-msg-avatars">
          {RECENT_CHATS.map((chat) => (
            <img
              key={chat.id}
              src={chat.avatar}
              alt=""
              className="ig-msg-mini-avatar"
            />
          ))}
        </span>
      </button>
    </div>
  );
}
