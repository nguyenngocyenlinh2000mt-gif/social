import { useState } from "react";
import { getInitials, getTopicStyle } from "../data/posts";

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

  console.log("Render PostCard:", post.id);

  const topicStyle = getTopicStyle(post.topic);

  function handleCommentSubmit(e) {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentText("");
  }

  function handleSaveEdit(e) {
    e.preventDefault();
    const trimmed = editDraft.trim();
    if (!trimmed) return;
    onEditPost(post.id, trimmed);
    setIsEditing(false);
  }

  return (
    <article className="card post-card">
      <div className="post-header">
        <div className="post-author-wrap">
          <div
            className="avatar avatar-md"
            style={{ background: post.avatarColor || "linear-gradient(135deg, #4f46e5, #2563eb)" }}
          >
            {getInitials(post.author)}
          </div>
          <div className="post-author-info">
            <div className="post-author-row">
              <button
                type="button"
                className="author-link"
                onClick={() => onSelectAuthor(post.author)}
              >
                {post.author}
              </button>
              <span className="post-handle">{post.handle}</span>
              {post.feeling && (
                <span className="post-feeling">
                  · {post.feeling.emoji} {post.feeling.label}
                </span>
              )}
            </div>
            <span className="post-time">
              {post.time}
              {post.edited ? " · Đã chỉnh sửa" : ""}
            </span>
          </div>
        </div>

        <div className="post-header-right">
          {post.topic && (
            <button
              type="button"
              className="topic-pill topic-badge"
              style={{
                color: topicStyle.color,
                backgroundColor: topicStyle.bg,
              }}
              onClick={() => onSelectTopic(post.topic)}
            >
              #{post.topic}
            </button>
          )}
          {post.isMine && !isEditing && (
            <button
              type="button"
              className="btn-edit"
              onClick={() => {
                setEditDraft(post.content);
                setIsEditing(true);
              }}
              title="Sửa bài viết"
            >
              Sửa
            </button>
          )}
          {post.isMine && (
            <button
              type="button"
              className="btn-delete"
              onClick={() => onDeletePost(post.id)}
              title="Xóa bài viết"
            >
              Xóa
            </button>
          )}
        </div>
      </div>

      {isEditing ? (
        <form className="edit-post-form" onSubmit={handleSaveEdit}>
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
              Lưu thay đổi
            </button>
          </div>
        </form>
      ) : (
        <p className="post-content">{post.content}</p>
      )}

      {post.imageUrl && !imgError && (
        <div className="post-media">
          <img
            src={post.imageUrl}
            alt={`Ảnh đính kèm của ${post.author}`}
            onError={() => setImgError(true)}
          />
        </div>
      )}

      <div className="post-stats-line">
        <span>{post.likes} lượt thích</span>
        <span className="dot-sep">·</span>
        <span>{post.comments.length} bình luận</span>
      </div>

      <div className="post-actions post-actions-4">
        <button
          type="button"
          className={`action-btn ${post.liked ? "is-liked" : ""}`}
          onClick={() => onToggleLike(post.id)}
        >
          <svg className={post.liked ? "heart-pop" : ""} viewBox="0 0 24 24" width="17" height="17" fill={post.liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span>Thích</span>
        </button>

        <button
          type="button"
          className={`action-btn ${showComments ? "is-active" : ""}`}
          onClick={() => setShowComments((prev) => !prev)}
        >
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <span>Bình luận</span>
        </button>

        <button
          type="button"
          className="action-btn"
          onClick={() => onSharePost(post)}
        >
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          <span>Chia sẻ</span>
        </button>

        <button
          type="button"
          className={`action-btn ${post.saved ? "is-saved" : ""}`}
          onClick={() => onToggleSave(post.id)}
        >
          <svg viewBox="0 0 24 24" width="17" height="17" fill={post.saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          <span>{post.saved ? "Đã lưu" : "Lưu"}</span>
        </button>
      </div>

      {showComments && (
        <div className="comments-box">
          {post.comments.length === 0 ? (
            <p className="comments-empty">
              Chưa có bình luận nào. Hãy là người đầu tiên!
            </p>
          ) : (
            <ul className="comments-list">
              {post.comments.map((c) => (
                <li key={c.id} className="comment-item">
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
                  <div className="comment-bubble">
                    <div className="comment-meta">
                      <strong>{c.author}</strong>
                      <span>{c.time}</span>
                    </div>
                    <p>{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <form className="comment-form" onSubmit={handleCommentSubmit}>
            <input
              type="text"
              className="text-input"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Viết bình luận..."
            />
            <button
              type="submit"
              className="btn-primary btn-sm"
              disabled={!commentText.trim()}
            >
              Gửi
            </button>
          </form>
        </div>
      )}
    </article>
  );
}

export default PostCard;
