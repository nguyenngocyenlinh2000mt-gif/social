import { useEffect, useRef, useState } from "react";
import { AVATAR_COLORS, getInitials } from "../data/posts";

function EditProfileModal({ currentUser, onSave, onClose }) {
  const [name, setName] = useState(currentUser.name || "");
  const [handle, setHandle] = useState(currentUser.handle || "");
  const [role, setRole] = useState(currentUser.role || "");
  const [avatarUrl, setAvatarUrl] = useState(currentUser.avatarUrl || "");
  const [avatarColor, setAvatarColor] = useState(
    currentUser.avatarColor || AVATAR_COLORS[0]
  );
  const [previewErr, setPreviewErr] = useState(false);
  const avatarFileRef = useRef(null);

  function handleAvatarFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
        setPreviewErr(false);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  }

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const cleanName = name.trim();
  const cleanHandle = handle.trim().replace(/^@+/, "").replace(/\s+/g, "_");
  const canSave = cleanName.length > 0 && cleanHandle.length > 0;

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSave) return;
    onSave({
      name: cleanName,
      handle: cleanHandle,
      role: role.trim() || "Thành viên Letters Social",
      avatarColor,
      avatarUrl: previewErr ? "" : avatarUrl.trim(),
    });
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Chỉnh sửa trang cá nhân"
      onClick={onClose}
    >
      <div
        className="card profile-edit-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="story-create-header">
          <h3>Chỉnh sửa trang cá nhân</h3>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Đóng"
          >
            ×
          </button>
        </div>

        <div className="profile-edit-preview">
          <div className="ig-story-ring">
            <div className="ig-story-ring-inner">
              {avatarUrl.trim() && !previewErr ? (
                <img
                  className="avatar ig-avatar-story avatar-img"
                  src={avatarUrl.trim()}
                  alt="Ảnh đại diện xem trước"
                  onError={() => setPreviewErr(true)}
                />
              ) : (
                <div
                  className="avatar ig-avatar-story"
                  style={{ background: avatarColor }}
                >
                  {getInitials(cleanName || currentUser.name)}
                </div>
              )}
            </div>
          </div>
          <div>
            <strong>{cleanHandle || "username"}</strong>
            <span>{cleanName || "Tên hiển thị"}</span>
          </div>
        </div>

        <form className="profile-edit-form" onSubmit={handleSubmit}>
          <label className="field-group">
            <span>Tên hiển thị</span>
            <input
              type="text"
              className="text-input"
              maxLength={40}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ví dụ: Nguyễn Ngọc Yến Linh"
              required
            />
          </label>

          <label className="field-group">
            <span>Tên người dùng (username)</span>
            <input
              type="text"
              className="text-input"
              maxLength={30}
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="Ví dụ: yenlinh_dev"
              required
            />
          </label>

          <label className="field-group">
            <span>Tiểu sử</span>
            <input
              type="text"
              className="text-input"
              maxLength={90}
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Giới thiệu ngắn về bạn..."
            />
          </label>

          <div className="field-group">
            <span>Ảnh đại diện (tải từ máy hoặc dán URL)</span>
            <div className="avatar-upload-row">
              <input
                ref={avatarFileRef}
                type="file"
                accept="image/*"
                className="hidden-file-input"
                onChange={handleAvatarFile}
              />
              <button
                type="button"
                className="btn-secondary btn-sm"
                onClick={() => avatarFileRef.current?.click()}
              >
                Chọn ảnh từ máy
              </button>
              {avatarUrl && (
                <button
                  type="button"
                  className="btn-link"
                  onClick={() => {
                    setAvatarUrl("");
                    setPreviewErr(false);
                  }}
                >
                  Xóa ảnh
                </button>
              )}
            </div>
            <input
              type="url"
              className="text-input"
              value={avatarUrl.startsWith("data:") ? "" : avatarUrl}
              onChange={(e) => {
                setAvatarUrl(e.target.value);
                setPreviewErr(false);
              }}
              placeholder="Hoặc dán URL ảnh (https://...)"
            />
          </div>

          <div className="field-group">
            <span>Màu nền avatar</span>
            <div className="story-theme-list">
              {AVATAR_COLORS.map((color, idx) => (
                <button
                  key={color}
                  type="button"
                  className={`theme-swatch ${avatarColor === color ? "active" : ""}`}
                  style={{ background: color }}
                  onClick={() => setAvatarColor(color)}
                  aria-label={`Chọn màu avatar ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="story-create-actions">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Hủy
            </button>
            <button type="submit" className="btn-primary" disabled={!canSave}>
              Lưu hồ sơ
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProfileModal;
