import { useRef, useState } from "react";
import {
  FEELINGS,
  compressImageFile,
  getInitials,
  getTopicStyle,
} from "../data/posts";

const MAX_LENGTH = 500;

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function getFileExt(name) {
  const parts = name.split(".");
  if (parts.length < 2) return "FILE";
  return parts.pop().slice(0, 4).toUpperCase();
}

function CreatePost({ currentUser, topics, onCreatePost, sending = false }) {
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState(topics[0] || "React");
  const [feeling, setFeeling] = useState(null);
  const [showFeelings, setShowFeelings] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [uploadedPhoto, setUploadedPhoto] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [attachments, setAttachments] = useState([]);
  const [error, setError] = useState("");
  const photoInputRef = useRef(null);
  const fileInputRef = useRef(null);

  const previewPhoto = uploadedPhoto || imageUrl.trim();
  const remaining = MAX_LENGTH - content.length;
  const canSubmit =
    content.trim().length > 0 ||
    previewPhoto.length > 0 ||
    attachments.length > 0;

  async function handlePhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1080, 0.84);
      setUploadedPhoto(dataUrl);
      setImageUrl("");
      setShowUrlInput(false);
    } catch {
      setUploadedPhoto(URL.createObjectURL(file));
    }
    e.target.value = "";
  }

  function handleFileChange(e) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const mapped = files.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      size: formatFileSize(file.size),
      ext: getFileExt(file.name),
      isImage: file.type.startsWith("image/"),
      url: URL.createObjectURL(file),
    }));

    setAttachments((prev) => [...prev, ...mapped]);
    e.target.value = "";
  }

  function handleRemoveAttachment(id) {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (sending) return;
    if (!canSubmit) {
      setError("Vui lòng nhập nội dung hoặc chọn ảnh trước khi đăng bài!");
      return;
    }
    setError("");

    const firstImageAttachment = !previewPhoto
      ? attachments.find((a) => a.isImage)
      : null;

    const remainingAttachments = firstImageAttachment
      ? attachments.filter((a) => a.id !== firstImageAttachment.id)
      : attachments;

    const finalImage = previewPhoto || firstImageAttachment?.url || "";

    const ok = await onCreatePost({
      content:
        content.trim() ||
        (finalImage ? "Đã chia sẻ một khoảnh khắc Giáng sinh 🎄" : "Đã chia sẻ tệp đính kèm"),
      topic,
      feeling,
      imageUrl: finalImage,
      attachments: remainingAttachments,
    });

    if (ok !== false) {
      setContent("");
      setFeeling(null);
      setShowFeelings(false);
      setImageUrl("");
      setUploadedPhoto("");
      setShowUrlInput(false);
      setAttachments([]);
    }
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
              onChange={(e) => {
                setContent(e.target.value);
                if (error) setError("");
              }}
              placeholder="Chia sẻ ảnh hoặc điều gì đó ấm áp mùa Giáng sinh..."
            />
            {error && <p className="composer-error">{error}</p>}
          </div>
        </div>

        <input
          ref={photoInputRef}
          type="file"
          accept="image/*"
          className="hidden-file-input"
          onChange={handlePhotoChange}
          aria-label="Chọn ảnh để đăng"
        />

        <input
          ref={fileInputRef}
          type="file"
          multiple
          className="hidden-file-input"
          onChange={handleFileChange}
          aria-label="Chọn tệp đính kèm"
        />

        {previewPhoto && (
          <div className="composer-photo-preview-wrap">
            <div className="composer-preview composer-preview-lg">
              <img
                src={previewPhoto}
                alt="Xem trước ảnh bài viết"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              <button
                type="button"
                className="photo-remove-btn"
                onClick={() => {
                  setUploadedPhoto("");
                  setImageUrl("");
                }}
                aria-label="Gỡ ảnh"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {showUrlInput && (
          <div className="composer-image-row">
            <input
              type="url"
              className="text-input"
              value={imageUrl}
              onChange={(e) => {
                setImageUrl(e.target.value);
                setUploadedPhoto("");
              }}
              placeholder="Hoặc dán URL hình ảnh (https://...)"
            />
          </div>
        )}

        {attachments.length > 0 && (
          <div className="composer-attachments">
            {attachments.map((att) => (
              <div key={att.id} className="attachment-chip">
                {att.isImage ? (
                  <img
                    src={att.url}
                    alt={att.name}
                    className="attachment-thumb"
                  />
                ) : (
                  <span className={`ig-file-badge ext-${att.ext.toLowerCase()}`}>
                    {att.ext}
                  </span>
                )}
                <div className="attachment-chip-info">
                  <strong>{att.name}</strong>
                  <span>{att.size}</span>
                </div>
                <button
                  type="button"
                  className="attachment-remove"
                  onClick={() => handleRemoveAttachment(att.id)}
                  aria-label={`Gỡ ${att.name}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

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
              className={`btn-ghost ${uploadedPhoto ? "active" : ""}`}
              onClick={() => photoInputRef.current?.click()}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
              <span>Đăng ảnh</span>
            </button>

            <button
              type="button"
              className={`btn-ghost ${attachments.length > 0 ? "active" : ""}`}
              onClick={() => fileInputRef.current?.click()}
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
              </svg>
              <span>Tệp</span>
            </button>

            <button
              type="button"
              className={`btn-ghost ${showUrlInput ? "active" : ""}`}
              onClick={() => setShowUrlInput((prev) => !prev)}
            >
              <span>Link ảnh</span>
            </button>

            <button
              type="button"
              className={`btn-ghost ${showFeelings || feeling ? "active" : ""}`}
              onClick={() => setShowFeelings((prev) => !prev)}
            >
              <span>😊</span>
            </button>

            <span className={`char-count ${remaining < 50 ? "warn" : ""}`}>
              {remaining}
            </span>
          </div>

          <button type="submit" className="btn-primary btn-with-icon" disabled={sending}>
            <span>{sending ? "Đang gửi..." : "Đăng bài"}</span>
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
