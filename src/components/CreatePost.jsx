import { useState } from "react";
import { FEELINGS, getInitials, getTopicStyle } from "../data/posts";

const MAX_LENGTH = 500;

function CreatePost({ currentUser, topics, onCreatePost }) {
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState(topics[0] || "React");
  const [feeling, setFeeling] = useState(null);
  const [showFeelings, setShowFeelings] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [showImageInput, setShowImageInput] = useState(false);

  const remaining = MAX_LENGTH - content.length;
  const canSubmit = content.trim().length > 0;

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;

    onCreatePost({
      content: content.trim(),
      topic,
      feeling,
      imageUrl: imageUrl.trim(),
    });

    setContent("");
    setFeeling(null);
    setShowFeelings(false);
    setImageUrl("");
    setShowImageInput(false);
  }

  return (
    <section className="card composer-card" aria-label="Tạo bài viết mới">
      <form onSubmit={handleSubmit}>
        <div className="composer-top">
          {currentUser.avatarUrl ? (
            <img
              className="avatar avatar-md avatar-img"
              src={currentUser.avatarUrl}
              alt={currentUser.name}
            />
          ) : (
            <div
              className="avatar avatar-md"
              style={{ background: currentUser.avatarColor }}
            >
              {getInitials(currentUser.name)}
            </div>
          )}
          <div className="composer-input-wrap">
            {feeling && (
              <div className="selected-feeling-chip">
                <span>
                  đang cảm thấy {feeling.emoji} <strong>{feeling.label}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setFeeling(null)}
                  aria-label="Bỏ cảm xúc"
                >
                  ×
                </button>
              </div>
            )}
            <textarea
              className="composer-textarea"
              rows={3}
              maxLength={MAX_LENGTH}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Bạn muốn chia sẻ điều gì với lớp hôm nay?"
            />
          </div>
        </div>

        {showFeelings && (
          <div className="feeling-picker">
            {FEELINGS.map((f) => {
              const active = feeling?.label === f.label;
              return (
                <button
                  key={f.label}
                  type="button"
                  className={`feeling-option ${active ? "active" : ""}`}
                  onClick={() => {
                    setFeeling(active ? null : f);
                    setShowFeelings(false);
                  }}
                >
                  <span>{f.emoji}</span>
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {showImageInput && (
          <div className="composer-image-row">
            <input
              type="url"
              className="text-input"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="Dán URL hình ảnh (https://...)"
            />
            {imageUrl.trim() && (
              <div className="composer-preview">
                <img
                  src={imageUrl.trim()}
                  alt="Xem trước ảnh đính kèm"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            )}
          </div>
        )}

        <div className="composer-topics">
          {topics.map((t) => {
            const style = getTopicStyle(t);
            const isSelected = topic === t;
            return (
              <button
                key={t}
                type="button"
                className={`topic-pill ${isSelected ? "active" : ""}`}
                style={
                  isSelected
                    ? {
                        color: style.color,
                        backgroundColor: style.bg,
                        borderColor: style.color,
                      }
                    : undefined
                }
                onClick={() => setTopic(t)}
              >
                #{t}
              </button>
            );
          })}
        </div>

        <div className="composer-footer">
          <div className="composer-tools">
            <button
              type="button"
              className={`btn-ghost ${showImageInput ? "active" : ""}`}
              onClick={() => setShowImageInput((prev) => !prev)}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span>Thêm ảnh</span>
            </button>

            <button
              type="button"
              className={`btn-ghost ${showFeelings || feeling ? "active" : ""}`}
              onClick={() => setShowFeelings((prev) => !prev)}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
              </svg>
              <span>Cảm xúc</span>
            </button>

            <span className={`char-count ${remaining < 50 ? "warn" : ""}`}>
              Còn {remaining}
            </span>
          </div>

          <button type="submit" className="btn-primary btn-with-icon" disabled={!canSubmit}>
            <span>Đăng bài</span>
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePost;
