export default function PostCard({
  post,
  onToggleLike,
  onToggleSave,
  onNextSlide,
  onPrevSlide,
}) {
  if (!post) return null;

  const {
    id,
    username,
    avatar,
    verified = false,
    timeAgo = "",
    filmRoll = "ROLL #04 · ISO 400",
    slides = [],
    image = "",
    caption = "",
    likesLabel = "356k",
    commentsLabel = "6,553",
    repostsLabel = "2,818",
    sharesLabel = "36.6k",
    likedBy = "alexandr",
    liked = false,
    saved = false,
    activeSlide = 0,
  } = post;

  const normalizedSlides =
    Array.isArray(slides) && slides.length > 0
      ? slides
      : [
          {
            id: `${id}-slide-0`,
            image,
            alt: caption || `Photo by ${username}`,
            stock: "KODAK GOLD 200",
            stamp: "'96 05 03",
          },
        ];

  const safeIndex =
    ((activeSlide % normalizedSlides.length) + normalizedSlides.length) %
    normalizedSlides.length;
  const currentSlide = normalizedSlides[safeIndex];
  const hasMultipleSlides = normalizedSlides.length > 1;

  return (
    <article
      className="ig-post polaroid-card"
      aria-label={`Post by ${username}`}
    >
      <header className="ig-post-header">
        <div className="ig-post-author">
          <span className="ig-post-avatar-ring">
            <img
              src={avatar}
              alt={username}
              className="ig-post-avatar"
              loading="lazy"
            />
          </span>
          <div className="ig-post-meta">
            <span className="ig-post-username">
              {username}
              {verified ? (
                <span
                  className="ig-verified-badge"
                  title="Verified"
                  aria-label="Verified"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="ig-verified-svg"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9.6 16.4 5.4 12.2l1.4-1.4 2.8 2.8 7.6-7.6 1.4 1.4-9 9Z" />
                  </svg>
                </span>
              ) : null}
            </span>
            {timeAgo ? <span className="ig-post-time">· {timeAgo}</span> : null}
          </div>
        </div>

        <div className="ig-post-header-right">
          <span className="ig-film-tag">{currentSlide.stock || filmRoll}</span>
          <button
            type="button"
            className="ig-post-more"
            aria-label="More options"
          >
            •••
          </button>
        </div>
      </header>

      <div className="ig-post-media">
        <div key={currentSlide.id || safeIndex} className="ig-slide-frame">
          <img
            src={currentSlide.image}
            alt={currentSlide.alt || caption || `Photo by ${username}`}
            className="ig-post-image"
            loading="lazy"
          />
          <span className="ig-film-grain" aria-hidden="true" />
          <span className="ig-film-vignette" aria-hidden="true" />
          <span className="ig-date-stamp" aria-hidden="true">
            {currentSlide.stamp || "'96 05 03"}
          </span>
          <span className="ig-frame-counter" aria-hidden="true">
            {String(safeIndex + 1).padStart(2, "0")}A
          </span>
        </div>

        {hasMultipleSlides && safeIndex > 0 ? (
          <button
            type="button"
            className="ig-carousel-prev"
            aria-label="Previous slide"
            onClick={() => onPrevSlide?.(id)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <path
                d="m15 18-6-6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : null}

        {hasMultipleSlides ? (
          <button
            type="button"
            className="ig-carousel-next"
            aria-label="Next slide"
            onClick={() => onNextSlide?.(id)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              aria-hidden="true"
            >
              <path
                d="m9 6 6 6-6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        ) : null}
      </div>

      {hasMultipleSlides ? (
        <div className="ig-carousel-dots" aria-hidden="true">
          {normalizedSlides.map((slide, idx) => (
            <span
              key={slide.id || idx}
              className={`ig-dot ${idx === safeIndex ? "is-active" : ""}`}
            />
          ))}
        </div>
      ) : null}

      <div className="ig-post-actions">
        <div className="ig-post-actions-left">
          <button
            type="button"
            className={`ig-action-btn ${liked ? "is-liked" : ""}`}
            aria-pressed={liked}
            aria-label={liked ? "Unlike post" : "Like post"}
            onClick={() => onToggleLike?.(id)}
          >
            {liked ? (
              <svg
                viewBox="0 0 24 24"
                className="ig-action-svg"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M12 20.8s-8.4-5.2-8.4-11.4A4.9 4.9 0 0 1 12 5.9a4.9 4.9 0 0 1 8.4 3.5c0 6.2-8.4 11.4-8.4 11.4Z" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="ig-action-svg"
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
            )}
            <span className="ig-action-count">{likesLabel}</span>
          </button>

          <button type="button" className="ig-action-btn" aria-label="Comment">
            <svg
              viewBox="0 0 24 24"
              className="ig-action-svg"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d="M20.5 11.8a8.4 8.4 0 0 1-12.3 7.4L3.5 20.5l1.3-4.6A8.4 8.4 0 1 1 20.5 11.8Z"
                strokeLinejoin="round"
              />
            </svg>
            <span className="ig-action-count">{commentsLabel}</span>
          </button>

          <button type="button" className="ig-action-btn" aria-label="Repost">
            <svg
              viewBox="0 0 24 24"
              className="ig-action-svg"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d="M17 2.5 20.5 6 17 9.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M3.5 11V9a3 3 0 0 1 3-3h14" strokeLinecap="round" />
              <path
                d="M7 21.5 3.5 18 7 14.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path d="M20.5 13v2a3 3 0 0 1-3 3h-14" strokeLinecap="round" />
            </svg>
            <span className="ig-action-count">{repostsLabel}</span>
          </button>

          <button type="button" className="ig-action-btn" aria-label="Share">
            <svg
              viewBox="0 0 24 24"
              className="ig-action-svg"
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
            <span className="ig-action-count">{sharesLabel}</span>
          </button>
        </div>

        <button
          type="button"
          className={`ig-action-btn ig-action-btn--icon-only ${saved ? "is-saved" : ""}`}
          aria-pressed={saved}
          aria-label={saved ? "Remove from saved" : "Save post"}
          onClick={() => onToggleSave?.(id)}
        >
          {saved ? (
            <svg
              viewBox="0 0 24 24"
              className="ig-action-svg"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M5 3.5A1.5 1.5 0 0 1 6.5 2h11A1.5 1.5 0 0 1 19 3.5V21l-7-4.4L5 21V3.5Z" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="ig-action-svg"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path
                d="M6.2 3.5h11.6a1.2 1.2 0 0 1 1.2 1.2V20.5l-7-4.5-7 4.5V4.7a1.2 1.2 0 0 1 1.2-1.2Z"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>

      <div className="ig-post-footer">
        <p className="ig-liked-by">
          <img src={avatar} alt="" className="ig-liked-mini-avatar" />
          <span>
            Liked by <strong>{likedBy}</strong> and{" "}
            <strong>{likesLabel} others</strong>
          </span>
        </p>

        {caption ? (
          <p className="ig-post-caption">
            <strong>{username}</strong>
            {verified ? (
              <span
                className="ig-verified-badge ig-verified-badge--inline"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="ig-verified-svg"
                  fill="currentColor"
                >
                  <path d="M9.6 16.4 5.4 12.2l1.4-1.4 2.8 2.8 7.6-7.6 1.4 1.4-9 9Z" />
                </svg>
              </span>
            ) : null}{" "}
            {caption}
          </p>
        ) : null}

        <button type="button" className="ig-translate-btn">
          See Translation
        </button>
      </div>
    </article>
  );
}
