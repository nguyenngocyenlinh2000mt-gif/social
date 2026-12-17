import { useEffect, useState } from "react";
import { STORY_THEMES, getInitials } from "../data/posts";

const STORY_EMOJIS = ["✨", "🔥", "💻", "🎉", "☕", "💡"];

function StoryBar({
  stories,
  currentUser,
  onAddStory,
  onMarkViewed,
  onReactStory,
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [storyText, setStoryText] = useState("");
  const [storyEmoji, setStoryEmoji] = useState(STORY_EMOJIS[0]);
  const [storyBg, setStoryBg] = useState(STORY_THEMES[0]);

  const activeStory =
    activeIndex !== null && stories[activeIndex] ? stories[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null && !showCreate) return;
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setActiveIndex(null);
        setShowCreate(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, showCreate]);

  function openStory(index) {
    setActiveIndex(index);
    const story = stories[index];
    if (story && !story.viewed) {
      onMarkViewed(story.id);
    }
  }

  function handlePrev() {
    if (activeIndex === null || activeIndex <= 0) return;
    openStory(activeIndex - 1);
  }

  function handleNext() {
    if (activeIndex === null) return;
    if (activeIndex < stories.length - 1) {
      openStory(activeIndex + 1);
    } else {
      setActiveIndex(null);
    }
  }

  function handleCreateSubmit(e) {
    e.preventDefault();
    const trimmed = storyText.trim();
    if (!trimmed) return;
    onAddStory({
      text: trimmed,
      emoji: storyEmoji,
      bg: storyBg,
    });
    setStoryText("");
    setShowCreate(false);
  }

  return (
    <>
      <section className="ig-stories" aria-label="Tin của lớp">
        <div className="ig-stories-track">
          <button
            type="button"
            className="ig-story-item"
            onClick={() => setShowCreate(true)}
          >
            <div className="ig-story-ring ig-story-ring-own">
              <div className="ig-story-ring-inner">
                {currentUser.avatarUrl ? (
                  <img
                    className="avatar ig-avatar-story avatar-img"
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                  />
                ) : (
                  <div
                    className="avatar ig-avatar-story"
                    style={{ background: currentUser.avatarColor }}
                  >
                    {getInitials(currentUser.name)}
                  </div>
                )}
              </div>
              <span className="ig-story-plus" aria-hidden="true">+</span>
            </div>
            <span className="ig-story-name">Tin của bạn</span>
          </button>

          {stories.map((story, idx) => (
            <button
              key={story.id}
              type="button"
              className="ig-story-item"
              onClick={() => openStory(idx)}
            >
              <div className={`ig-story-ring ${story.viewed ? "is-viewed" : ""}`}>
                <div className="ig-story-ring-inner">
                  <div
                    className="avatar ig-avatar-story"
                    style={{ background: story.avatarColor }}
                  >
                    {getInitials(story.author)}
                  </div>
                </div>
              </div>
              <span className="ig-story-name">{story.handle}</span>
            </button>
          ))}
        </div>
      </section>

      {activeStory && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Tin của ${activeStory.author}`}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="story-modal"
            style={{ background: activeStory.bg }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="story-progress-row">
              {stories.map((s, i) => (
                <div key={s.id} className="story-progress-seg">
                  <div
                    className={`story-progress-fill ${
                      i <= activeIndex ? "filled" : ""
                    }`}
                  />
                </div>
              ))}
            </div>

            <div className="story-modal-header">
              <div className="story-modal-author">
                <div
                  className="avatar avatar-sm"
                  style={{ background: activeStory.avatarColor }}
                >
                  {getInitials(activeStory.author)}
                </div>
                <div>
                  <strong>{activeStory.handle}</strong>
                  <span>{activeStory.time}</span>
                </div>
              </div>
              <button
                type="button"
                className="story-close-btn"
                onClick={() => setActiveIndex(null)}
                aria-label="Đóng tin"
              >
                ×
              </button>
            </div>

            <div className="story-modal-body">
              <div className="story-big-emoji">{activeStory.emoji}</div>
              <p className="story-modal-text">{activeStory.text}</p>
            </div>

            <div className="story-modal-footer">
              <div className="story-nav-btns">
                <button
                  type="button"
                  className="story-nav-btn"
                  onClick={handlePrev}
                  disabled={activeIndex === 0}
                >
                  ← Trước
                </button>
                <button
                  type="button"
                  className="story-nav-btn"
                  onClick={handleNext}
                >
                  {activeIndex < stories.length - 1 ? "Tiếp →" : "Đóng"}
                </button>
              </div>

              <div className="story-react-row">
                {["❤️", "🔥", "👏"].map((emo) => (
                  <button
                    key={emo}
                    type="button"
                    className="story-react-btn"
                    onClick={() => onReactStory(activeStory.author, emo)}
                    title={`Thả ${emo}`}
                  >
                    {emo}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {showCreate && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Tạo tin mới"
          onClick={() => setShowCreate(false)}
        >
          <div
            className="card story-create-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="story-create-header">
              <h3>Tạo tin mới</h3>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setShowCreate(false)}
                aria-label="Đóng"
              >
                ×
              </button>
            </div>

            <div className="story-preview-box" style={{ background: storyBg }}>
              <span className="story-preview-emoji">{storyEmoji}</span>
              <p>{storyText.trim() || "Chia sẻ khoảnh khắc nhanh với lớp..."}</p>
            </div>

            <form onSubmit={handleCreateSubmit} className="story-create-form">
              <textarea
                className="composer-textarea"
                rows={2}
                maxLength={160}
                value={storyText}
                onChange={(e) => setStoryText(e.target.value)}
                placeholder="Hôm nay bạn có điều gì thú vị?"
                autoFocus
              />

              <div className="story-picker-row">
                <div className="story-emoji-list">
                  {STORY_EMOJIS.map((emo) => (
                    <button
                      key={emo}
                      type="button"
                      className={`emoji-chip ${storyEmoji === emo ? "active" : ""}`}
                      onClick={() => setStoryEmoji(emo)}
                    >
                      {emo}
                    </button>
                  ))}
                </div>

                <div className="story-theme-list">
                  {STORY_THEMES.map((bg, i) => (
                    <button
                      key={bg}
                      type="button"
                      className={`theme-swatch ${storyBg === bg ? "active" : ""}`}
                      style={{ background: bg }}
                      onClick={() => setStoryBg(bg)}
                      aria-label={`Chọn màu nền ${i + 1}`}
                    />
                  ))}
                </div>
              </div>

              <div className="story-create-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowCreate(false)}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={!storyText.trim()}
                >
                  Đăng tin
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default StoryBar;
