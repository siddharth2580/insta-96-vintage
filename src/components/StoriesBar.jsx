const DEFAULT_STORIES = [
  {
    id: "zuck",
    username: "zuck",
    avatar: "https://i.pravatar.cc/150?img=11",
    seen: false,
  },
  {
    id: "muse",
    username: "muse",
    avatar: "https://i.pravatar.cc/150?img=32",
    seen: false,
  },
  {
    id: "chatgpt",
    username: "chatgpt",
    avatar: "https://i.pravatar.cc/150?img=68",
    seen: false,
  },
  {
    id: "alex",
    username: "alex.mercer",
    avatar: "https://i.pravatar.cc/150?img=12",
    seen: false,
  },
  {
    id: "cs50",
    username: "cs50",
    avatar: "https://i.pravatar.cc/150?img=40",
    seen: false,
  },
  {
    id: "harvard",
    username: "harvard",
    avatar: "https://i.pravatar.cc/150?img=52",
    seen: false,
  },
];

export default function StoriesBar({
  stories = DEFAULT_STORIES,
  activeStoryId = null,
  onSelectStory,
}) {
  const handleSelect = (story) => {
    if (typeof onSelectStory === "function") {
      onSelectStory(story);
    }
  };

  return (
    <section className="ig-stories" aria-label="Stories">
      <div className="ig-stories-track" role="list">
        {stories.map((story) => {
          const isSelected = activeStoryId === story.id;
          return (
            <div key={story.id} className="ig-story-cell" role="listitem">
              <button
                type="button"
                aria-pressed={isSelected}
                aria-label={`Open ${story.username}'s story`}
                className={`ig-story-btn ${story.seen ? "is-seen" : "is-unseen"} ${
                  isSelected ? "is-selected" : ""
                }`}
                onClick={() => handleSelect(story)}
              >
                <span className="ig-story-ring">
                  <img
                    src={story.avatar}
                    alt={story.username}
                    className="ig-story-avatar"
                    loading="lazy"
                  />
                </span>
                <span className="ig-story-username">{story.username}</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
