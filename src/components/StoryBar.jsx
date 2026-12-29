import { useEffect, useRef, useState } from "react";
import { STORY_THEMES, compressImageFile, getInitials } from "../data/posts";
import MapView from "./MapView";

const STORY_EMOJIS = ["✨", "🔥", "💻", "🎉", "☕", "💡"];

function formatLocationLabel(location) {
  if (!location) return "";
  if (location.placeName) {
    return `${location.placeName} (${location.lat.toFixed(5)}, ${location.lng.toFixed(5)})`;
  }
  return `${location.lat.toFixed(5)}, ${location.lng.toFixed(5)}`;
}

function StoryBar({
  stories,
  currentUser,
  selectedLocation,
  onAddStory,
  onMarkViewed,
  onReactStory,
}) {
  const [activeIndex, setActiveIndex] = useState(null);
  const [showCreate, setShowCreate] = useState(false);
  const [storyText, setStoryText] = useState("");
  const [storyEmoji, setStoryEmoji] = useState(STORY_EMOJIS[0]);
  const [storyBg, setStoryBg] = useState(STORY_THEMES[0]);
  const [storyImage, setStoryImage] = useState("");
  const [storyImageUrl, setStoryImageUrl] = useState("");
  const [showImageUrlInput, setShowImageUrlInput] = useState(false);
  const [showStoryMap, setShowStoryMap] = useState(false);
  const [storyLocation, setStoryLocation] = useState(null);
  const photoInputRef = useRef(null);

  const activeStory =
    activeIndex !== null && stories[activeIndex] ? stories[activeIndex] : null;
  const previewImage = storyImage || storyImageUrl.trim();
  const canSubmit = storyText.trim().length > 0 || previewImage.length > 0;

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

  async function handleStoryPhotoChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 1080, 0.84);
      setStoryImage(dataUrl);
      setStoryImageUrl("");
      setShowImageUrlInput(false);
    } catch {
      setStoryImage(URL.createObjectURL(file));
    }
    e.target.value = "";
  }

  function resetCreateForm() {
    setStoryText("");
    setStoryImage("");
    setStoryImageUrl("");
    setShowImageUrlInput(false);
    setShowStoryMap(false);
    setStoryLocation(null);
  }

  function handleCloseCreate() {
    setShowCreate(false);
    setShowStoryMap(false);
  }

  function handleCreateSubmit(e) {
    e.preventDefault();
    if (!canSubmit) return;
    onAddStory({
      text: storyText.trim(),
      emoji: storyEmoji,
      bg: storyBg,
      imageUrl: previewImage,
      location: storyLocation,
    });
    resetCreateForm();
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
                  {story.imageUrl ? (
                    <img
                      className="avatar ig-avatar-story avatar-img"
                      src={story.imageUrl}
                      alt={story.author}
                    />
                  ) : (
                    <div
                      className="avatar ig-avatar-story"
                      style={{ background: story.avatarColor }}
                    >
                      {getInitials(story.author)}
                    </div>
                  )}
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
              {activeStory.imageUrl ? (
                <div className="story-viewer-photo-wrap">
                  <img
                    src={activeStory.imageUrl}
                    alt={activeStory.text || `Tin của ${activeStory.author}`}
                    className="story-viewer-photo"
                  />
                </div>
              ) : (
                <div className="story-big-emoji">{activeStory.emoji}</div>
              )}

              {activeStory.text && (
                <p className="story-modal-text">{activeStory.text}</p>
              )}

              {activeStory.location && (
                <div className="story-location-pill">
                  📍 Có vị trí đính kèm:{" "}
                  {formatLocationLabel(activeStory.location)}
                </div>
              )}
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
          onClick={handleCloseCreate}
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
                onClick={handleCloseCreate}
                aria-label="Đóng"
              >
                ×
              </button>
            </div>

            <div className="story-preview-box" style={{ background: storyBg }}>
              {previewImage ? (
                <div className="story-preview-photo-wrap">
                  <img
                    src={previewImage}
                    alt="Xem trước ảnh tin"
                    className="story-preview-photo"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  <button
                    type="button"
                    className="photo-remove-btn"
                    onClick={() => {
                      setStoryImage("");
                      setStoryImageUrl("");
                    }}
                    aria-label="Gỡ ảnh tin"
                  >
                    ×
                  </button>
                </div>
              ) : (
                <span className="story-preview-emoji">{storyEmoji}</span>
              )}
              <p>
                {storyText.trim() ||
                  (previewImage
                    ? ""
                    : "Chia sẻ khoảnh khắc nhanh với lớp...")}
              </p>
              {storyLocation && (
                <div className="story-location-pill">
                  📍 {formatLocationLabel(storyLocation)}
                </div>
              )}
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

              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                className="hidden-file-input"
                onChange={handleStoryPhotoChange}
                aria-label="Chọn ảnh cho tin"
              />

              <div className="story-media-tools">
                <button
                  type="button"
                  className={`btn-ghost ${storyImage ? "active" : ""}`}
                  onClick={() => photoInputRef.current?.click()}
                >
                  🖼️ Đăng ảnh
                </button>
                <button
                  type="button"
                  className={`btn-ghost ${showImageUrlInput ? "active" : ""}`}
                  onClick={() => setShowImageUrlInput((v) => !v)}
                >
                  🔗 Link ảnh
                </button>
                <button
                  type="button"
                  className={`btn-ghost ${showStoryMap || storyLocation ? "active" : ""}`}
                  onClick={() => setShowStoryMap((v) => !v)}
                >
                  📍 {showStoryMap ? "Ẩn bản đồ" : "Gắn địa chỉ"}
                </button>
                {selectedLocation && !storyLocation && (
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={() => setStoryLocation(selectedLocation)}
                  >
                    Dùng vị trí đã chọn
                  </button>
                )}
              </div>

              {showImageUrlInput && (
                <input
                  type="url"
                  className="text-input"
                  value={storyImageUrl}
                  onChange={(e) => {
                    setStoryImageUrl(e.target.value);
                    setStoryImage("");
                  }}
                  placeholder="Dán URL hình ảnh (https://...)"
                />
              )}

              {showStoryMap && (
                <div className="story-map-box">
                  <MapView onLocationChange={setStoryLocation} />
                  {storyLocation ? (
                    <div className="map-location-info">
                      <p>
                        Đã chọn: {formatLocationLabel(storyLocation)}
                      </p>
                      <button
                        type="button"
                        className="btn-link"
                        onClick={() => setStoryLocation(null)}
                      >
                        Bỏ vị trí
                      </button>
                    </div>
                  ) : (
                    <p className="story-map-hint">
                      Nhấn vào bản đồ hoặc tìm địa điểm để gắn vị trí cho tin.
                    </p>
                  )}
                </div>
              )}

              {!showStoryMap && storyLocation && (
                <div className="story-attached-location">
                  <span>📍 Đã gắn: {formatLocationLabel(storyLocation)}</span>
                  <button
                    type="button"
                    className="btn-link"
                    onClick={() => setStoryLocation(null)}
                  >
                    Bỏ
                  </button>
                </div>
              )}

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
                  onClick={handleCloseCreate}
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={!canSubmit}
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
