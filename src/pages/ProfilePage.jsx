import { Link } from "react-router-dom";
import NewsFeed from "../components/NewsFeed";
import { getInitials } from "../data/posts";

export default function ProfilePage({
  currentUser,
  stats,
  minePosts,
  onOpenEditProfile,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onEditPost,
  onDeletePost,
  onSharePost,
  onSelectTopic,
  onSelectAuthor,
}) {
  return (
    <section className="page-section" aria-label="Hồ sơ cá nhân">
      <div className="card ig-profile-banner-card">
        <div className="ig-profile-ring-lg">
          <div className="ig-story-ring-inner">
            {currentUser.avatarUrl ? (
              <img
                className="avatar ig-avatar-xl avatar-img"
                src={currentUser.avatarUrl}
                alt={currentUser.name}
              />
            ) : (
              <div
                className="avatar ig-avatar-xl"
                style={{ background: currentUser.avatarColor }}
              >
                {getInitials(currentUser.name)}
              </div>
            )}
          </div>
        </div>

        <div className="ig-profile-details">
          <div className="ig-profile-top-row">
            <h2>{currentUser.handle}</h2>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={onOpenEditProfile}
            >
              Chỉnh sửa trang cá nhân
            </button>
          </div>

          <div className="ig-profile-counts">
            <span>
              <strong>{stats.mineCount}</strong> bài viết
            </span>
            <span>
              <strong>{stats.likedCount}</strong> lượt thích
            </span>
            <span>
              <strong>{stats.savedCount}</strong> đã lưu
            </span>
          </div>

          <div className="ig-profile-bio">
            <strong>Họ tên: {currentUser.name}</strong>
            <p>Ngành: Lập trình Web · {currentUser.role}</p>
            <p>Ứng dụng: Letters Social Mini 5.0</p>
            <small className="profile-demo-note">
              Thông tin minh họa, chưa có đăng nhập.
            </small>
          </div>
        </div>
      </div>

      {minePosts.length > 0 ? (
        <NewsFeed
          posts={minePosts}
          currentUser={currentUser}
          activeFiltersLabel="Bài viết của bạn"
          hasActiveFilters={false}
          onResetFilters={() => {}}
          onToggleLike={onToggleLike}
          onToggleSave={onToggleSave}
          onAddComment={onAddComment}
          onEditPost={onEditPost}
          onDeletePost={onDeletePost}
          onSharePost={onSharePost}
          onSelectTopic={onSelectTopic}
          onSelectAuthor={onSelectAuthor}
        />
      ) : (
        <div className="card empty-state">
          <p>Bạn chưa đăng bài viết nào trên trang cá nhân.</p>
          <Link to="/create" className="btn-primary router-btn-link">
            Đăng bài viết đầu tiên
          </Link>
        </div>
      )}
    </section>
  );
}
