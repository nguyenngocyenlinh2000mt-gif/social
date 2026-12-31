import { Link } from "react-router-dom";
import CreatePost from "../components/CreatePost";

export default function CreatePostPage({
  currentUser,
  topics,
  onAddPost,
  sending,
  sendError,
  selectedLocation,
  onClearLocation,
}) {
  return (
    <section className="page-section" aria-label="Đăng bài mới">
      <div className="page-section-head">
        <h2>Đăng bài mới</h2>
        <Link to="/map" className="btn-secondary btn-sm router-btn-link">
          📍 Chọn vị trí trên bản đồ
        </Link>
      </div>

      {selectedLocation && (
        <div className="card attached-location-banner">
          <span>
            📍 Vị trí sẽ đính kèm bài đăng:{" "}
            {selectedLocation.placeName
              ? `${selectedLocation.placeName} (${selectedLocation.lat.toFixed(5)}, ${selectedLocation.lng.toFixed(5)})`
              : `${selectedLocation.lat.toFixed(5)}, ${selectedLocation.lng.toFixed(5)}`}
          </span>
          <button
            type="button"
            className="btn-link"
            onClick={onClearLocation}
          >
            Bỏ vị trí
          </button>
        </div>
      )}

      {sending && (
        <p className="api-status" role="status">
          Đang gửi bài viết...
        </p>
      )}
      {sendError && (
        <p role="alert" className="api-error error">
          {sendError}
        </p>
      )}

      <CreatePost
        currentUser={currentUser}
        topics={topics}
        sending={sending}
        onCreatePost={onAddPost}
      />
    </section>
  );
}
