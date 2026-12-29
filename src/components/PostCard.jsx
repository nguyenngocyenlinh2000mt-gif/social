import { useState } from "react";
import { POST_CARD_THEMES, getInitials } from "../data/posts";

function PostCard({
  post,
  currentUser,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onEditPost,
  onDeletePost,
  onSharePost,
  onSelectTopic,
  onSelectAuthor,
}) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [imgError, setImgError] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editDraft, setEditDraft] = useState(post.content);
  const [burstHeart, setBurstHeart] = useState(false);

  console.log("Render PostCard:", post.id);

  function handleDoubleClickMedia() {
    if (!post.liked) {
      onToggleLike(post.id);
    }
    setBurstHeart(true);
    setTimeout(() => setBurstHeart(false), 650);
  }

  function handleCommentSubmit(e) {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentText("");
    setShowComments(true);
  }

  function handleSaveEdit(e) {
    e.preventDefault();
    const trimmed = editDraft.trim();
    if (!trimmed) return;
    onEditPost(post.id, trimmed);
    setIsEditing(false);
  }

  const cardGradient =
    post.cardBg || POST_CARD_THEMES[post.id % POST_CARD_THEMES.length];

  return (
    <article className="ig-post">
      <div className="ig-post-header">
        <div className="ig-post-author">
          <button
            type="button"
            className="ig-mini-ring"
            onClick={() => onSelectAuthor(post.author)}
            aria-label={`Xem bài của ${post.author}`}
          >
            <span className="ig-mini-ring-inner">
              {post.avatarUrl ? (
                <img
                  className="avatar avatar-sm avatar-img"
                  src={post.avatarUrl}
                  alt={post.author}
                />
              ) : (
                <span
                  className="avatar avatar-sm"
                  style={{ background: post.avatarColor }}
                >
                  {getInitials(post.author)}
                </span>
              )}
            </span>
          </button>

          <div className="ig-post-meta">
            <div className="ig-post-meta-top">
              <button
                type="button"
                className="ig-username"
                onClick={() => onSelectAuthor(post.author)}
              >
                {post.handle}
              </button>
              <span className="ig-dot">•</span>
              <span className="ig-time">{post.time}</span>
              {post.edited && <span className="ig-time">· Đã sửa</span>}
            </div>
            <span className="ig-subline">
              {post.author}
              {post.feeling ? ` · ${post.feeling.emoji} ${post.feeling.label}` : ""}
            </span>
          </div>
        </div>

        <div className="ig-post-header-right">
          {post.isMine && !isEditing && (
            <button
              type="button"
              className="btn-edit"
              onClick={() => {
                setEditDraft(post.content);
                setIsEditing(true);
              }}
            >
              Sửa
            </button>
          )}
          {post.isMine && (
            <button
              type="button"
              className="btn-delete"
              onClick={() => onDeletePost(post.id)}
            >
              Xóa
            </button>
          )}
        </div>
      </div>

      {isEditing ? (
        <form className="edit-post-form ig-edit-pad" onSubmit={handleSaveEdit}>
          <textarea
            className="composer-textarea"
            rows={3}
            maxLength={500}
            value={editDraft}
            onChange={(e) => setEditDraft(e.target.value)}
            autoFocus
          />
          <div className="edit-post-actions">
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={() => setIsEditing(false)}
            >
              Hủy
            </button>
            <button
              type="submit"
              className="btn-primary btn-sm"
              disabled={!editDraft.trim()}
            >
              Lưu
            </button>
          </div>
        </form>
      ) : (
        <div
          className="ig-media-frame"
          onDoubleClick={handleDoubleClickMedia}
          title="Nhấn đúp để thả tim"
        >
          {post.imageUrl && !imgError ? (
            <img
              className="ig-media-img"
              src={post.imageUrl}
              alt={`Ảnh của ${post.author}`}
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="ig-quote-card" style={{ background: cardGradient }}>
              {post.topic && (
                <span className="ig-quote-tag">#{post.topic}</span>
              )}
              <p className="ig-quote-text">{post.content}</p>
              <span className="ig-quote-author">— {post.author}</span>
            </div>
          )}

          {burstHeart && (
            <div className="ig-heart-burst" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="84" height="84" fill="#ffffff">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
          )}
        </div>
      )}

      <div className="ig-post-body">
        <div className="ig-action-bar">
          <div className="ig-action-left">
            <button
              type="button"
              className={`ig-icon-action ${post.liked ? "is-liked" : ""}`}
              onClick={() => onToggleLike(post.id)}
              aria-label={post.liked ? "Bỏ thích" : "Thích"}
              title={post.liked ? "Bỏ thích" : "Thích"}
            >
              <svg className={post.liked ? "heart-pop" : ""} viewBox="0 0 24 24" width="24" height="24" fill={post.liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </button>

            <button
              type="button"
              className="ig-icon-action"
              onClick={() => setShowComments((prev) => !prev)}
              aria-label="Bình luận"
              title="Bình luận"
            >
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
            </button>

            <button
              type="button"
              className="ig-icon-action"
              onClick={() => onSharePost(post)}
              aria-label="Chia sẻ"
              title="Chia sẻ"
            >
              <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </div>

          <button
            type="button"
            className={`ig-icon-action ${post.saved ? "is-saved" : ""}`}
            onClick={() => onToggleSave(post.id)}
            aria-label={post.saved ? "Bỏ lưu" : "Lưu bài viết"}
            title={post.saved ? "Đã lưu" : "Lưu"}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill={post.saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
          </button>
        </div>

        <div className="ig-likes-count">{post.likes} lượt thích</div>

        <div className="ig-caption">
          <button
            type="button"
            className="ig-username ig-caption-user"
            onClick={() => onSelectAuthor(post.author)}
          >
            {post.handle}
          </button>{" "}
          <span>{post.content}</span>{" "}
          {post.topic && (
            <button
              type="button"
              className="ig-hashtag"
              onClick={() => onSelectTopic(post.topic)}
            >
              #{post.topic}
            </button>
          )}
        </div>

        {post.location && (
          <p className="post-location-badge">
            📍 Có vị trí đính kèm:{" "}
            {post.location.placeName
              ? `${post.location.placeName} (${post.location.lat.toFixed(5)}, ${post.location.lng.toFixed(5)})`
              : `${post.location.lat.toFixed(5)}, ${post.location.lng.toFixed(5)}`}
          </p>
        )}

        {post.attachments && post.attachments.length > 0 && (
          <div className="ig-attachments-list">
            {post.attachments.map((att) => (
              <a
                key={att.id}
                className="ig-attachment-card"
                href={att.url}
                download={att.name}
                target="_blank"
                rel="noreferrer"
              >
                {att.isImage ? (
                  <img
                    src={att.url}
                    alt={att.name}
                    className="attachment-thumb"
                  />
                ) : (
                  <span className={`ig-file-badge ext-${(att.ext || "file").toLowerCase()}`}>
                    {att.ext || "FILE"}
                  </span>
                )}
                <div className="ig-attachment-meta">
                  <strong>{att.name}</strong>
                  <span>{att.size}</span>
                </div>
                <span className="ig-file-download">Tải về</span>
              </a>
            ))}
          </div>
        )}

        {post.comments.length > 0 && (
          <button
            type="button"
            className="ig-view-comments"
            onClick={() => setShowComments((prev) => !prev)}
          >
            {showComments
              ? "Ẩn bình luận"
              : `Xem tất cả ${post.comments.length} bình luận`}
          </button>
        )}

        {showComments && (
          <ul className="ig-comments-list">
            {post.comments.map((c) => (
              <li key={c.id} className="ig-comment-row">
                <div
                  className="avatar avatar-xs"
                  style={{
                    background:
                      c.author === currentUser.name
                        ? currentUser.avatarColor
                        : "linear-gradient(135deg, #64748b, #475569)",
                  }}
                >
                  {getInitials(c.author)}
                </div>
                <div className="ig-comment-text">
                  <strong>{c.author}</strong> <span>{c.text}</span>
                  <div className="ig-comment-time">{c.time}</div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <form className="ig-comment-form" onSubmit={handleCommentSubmit}>
          <input
            type="text"
            className="ig-comment-input"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Thêm bình luận..."
          />
          <button
            type="submit"
            className="ig-comment-submit"
            disabled={!commentText.trim()}
          >
            Đăng
          </button>
        </form>
      </div>
    </article>
  );
}

export default PostCard;
