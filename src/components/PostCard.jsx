import { useState } from "react";
import { getInitials, getTopicStyle } from "../data/posts";

function PostCard({
  post,
  currentUser,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onDeletePost,
  onSelectTopic,
  onSelectAuthor,
}) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [imgError, setImgError] = useState(false);

  console.log("Render PostCard:", post.id);

  const topicStyle = getTopicStyle(post.topic);

  function handleCommentSubmit(e) {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;
    onAddComment(post.id, trimmed);
    setCommentText("");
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
            </div>
            <span className="post-time">{post.time}</span>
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

      <p className="post-content">{post.content}</p>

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

      <div className="post-actions">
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
          <span>Bình luận ({post.comments.length})</span>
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
