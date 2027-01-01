import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import StoriesBar from "./components/StoriesBar.jsx";
import PostCard from "./components/PostCard.jsx";
import RightSidebar from "./components/RightSidebar.jsx";
import MessagesDock from "./components/MessagesDock.jsx";
import "./index.css";

const ACCOUNTS = [
  {
    id: "ryan",
    username: "ryan.keller",
    fullName: "Ryan Keller",
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=240&q=80",
  },
  {
    id: "claire",
    username: "claire.bennett",
    fullName: "Claire Bennett",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=240&q=80",
  },
];

const INITIAL_STORIES = [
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

const INITIAL_POSTS = [
  {
    id: "post-1",
    username: "zuck",
    avatar: "https://i.pravatar.cc/150?img=11",
    verified: true,
    timeAgo: "20 h",
    filmRoll: "ROLL #04 · ISO 400",
    activeSlide: 0,
    slides: [
      {
        id: "s1",
        image:
          "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=80",
        alt: "Evening celebration with wine glasses",
        stock: "KODAK GOLD 200",
        stamp: "'94 11 28",
      },
      {
        id: "s2",
        image:
          "https://images.unsplash.com/photo-1529543544282-ea669407fca3?auto=format&fit=crop&w=1000&q=80",
        alt: "Friends toasting together",
        stock: "FUJI SUPERIA 400",
        stamp: "'95 01 14",
      },
      {
        id: "s3",
        image:
          "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80",
        alt: "Dinner table gathering",
        stock: "PORTRA 160",
        stamp: "'96 05 03",
      },
      {
        id: "s4",
        image:
          "https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1000&q=80",
        alt: "Night party lights",
        stock: "CINESTILL 800T",
        stamp: "'97 09 19",
      },
      {
        id: "s5",
        image:
          "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
        alt: "Crowd celebrating at evening event",
        stock: "ILFORD HP5",
        stamp: "'98 12 31",
      },
    ],
    caption: "Big year.",
    likesLabel: "356k",
    commentsLabel: "6,553",
    repostsLabel: "2,818",
    sharesLabel: "36.6k",
    likedBy: "alexandr",
    liked: false,
    saved: false,
  },
];

const INITIAL_SUGGESTIONS = [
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

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [accountIndex, setAccountIndex] = useState(0);
  const [stories, setStories] = useState(INITIAL_STORIES);
  const [activeStoryId, setActiveStoryId] = useState(null);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [suggestions, setSuggestions] = useState(INITIAL_SUGGESTIONS);
  const [showAllSuggestions, setShowAllSuggestions] = useState(false);

  const currentUser = ACCOUNTS[accountIndex];

  const handleSwitchAccount = () => {
    setAccountIndex((prev) => (prev + 1) % ACCOUNTS.length);
  };

  const handleSelectStory = (story) => {
    setActiveStoryId(story.id);
    setStories((prev) =>
      prev.map((item) =>
        item.id === story.id ? { ...item, seen: true } : item,
      ),
    );
  };

  const handleToggleLike = (postId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, liked: !post.liked } : post,
      ),
    );
  };

  const handleToggleSave = (postId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId ? { ...post, saved: !post.saved } : post,
      ),
    );
  };

  const handleNextSlide = (postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId || !post.slides?.length) return post;
        const nextIndex = (post.activeSlide + 1) % post.slides.length;
        return { ...post, activeSlide: nextIndex };
      }),
    );
  };

  const handlePrevSlide = (postId) => {
    setPosts((prev) =>
      prev.map((post) => {
        if (post.id !== postId || !post.slides?.length) return post;
        const prevIndex =
          (post.activeSlide - 1 + post.slides.length) % post.slides.length;
        return { ...post, activeSlide: prevIndex };
      }),
    );
  };

  const handleToggleFollow = (userId) => {
    setSuggestions((prev) =>
      prev.map((user) =>
        user.id === userId ? { ...user, following: !user.following } : user,
      ),
    );
  };

  const activeStory = stories.find((item) => item.id === activeStoryId) || null;
  const visibleSuggestions = showAllSuggestions
    ? suggestions
    : suggestions.slice(0, 5);

  return (
    <div className="ig-shell retro-90s-app">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        avatarUrl={currentUser.avatar}
      />

      <main className="ig-main">
        <div className="ig-feed-column">
          {/* Permanent 90s Festival-Style Branding Banner */}
          <header
            className="retro-brand-banner"
            aria-label="Insta 96 Vintage Edition"
          >
            <div className="retro-brand-stripes" aria-hidden="true">
              <span className="stripe-red" />
              <span className="stripe-orange" />
              <span className="stripe-yellow" />
              <span className="stripe-teal" />
            </div>
            <div className="retro-brand-inner">
              <div className="retro-brand-logo-group">
                <span className="retro-brand-badge">90s</span>
                <div>
                  <h1 className="retro-brand-title">Insta &apos;96</h1>
                  <p className="retro-brand-sub">LIMITED ANALOG FILM EDITION</p>
                </div>
              </div>
              <div className="retro-brand-stamp">
                <span className="retro-rec-dot" aria-hidden="true" />
                <span>35MM · EST. 1996</span>
              </div>
            </div>
          </header>

          {/* Film-Strip Stories Container */}
          <div className="retro-stories-box">
            <div className="retro-sprockets" aria-hidden="true" />
            <StoriesBar
              stories={stories}
              activeStoryId={activeStoryId}
              onSelectStory={handleSelectStory}
            />
            <div className="retro-sprockets" aria-hidden="true" />
          </div>

          {activeStory && (
            <div className="ig-story-banner">
              NOW DEVELOPING:{" "}
              <strong>{activeStory.username.toUpperCase()}</strong>&apos;S ROLL
              (SEEN)
            </div>
          )}

          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onToggleLike={handleToggleLike}
              onToggleSave={handleToggleSave}
              onNextSlide={handleNextSlide}
              onPrevSlide={handlePrevSlide}
            />
          ))}
        </div>
      </main>

      <RightSidebar
        currentUser={currentUser}
        suggestions={visibleSuggestions}
        onToggleFollow={handleToggleFollow}
        onSwitchAccount={handleSwitchAccount}
        onSeeAll={() => setShowAllSuggestions((prev) => !prev)}
      />

      <MessagesDock />
    </div>
  );
}
