import { Link } from "react-router-dom";
import StoryBar from "../components/StoryBar";
import NewsFeed from "../components/NewsFeed";

export default function HomePage({
  posts,
  filteredPosts,
  currentUser,
  stories,
  selectedLocation,
  onAddStory,
  onMarkStoryViewed,
  onReactStory,
  showSearch,
  searchQuery,
  onSearchChange,
  showFeed,
  onShowFeed,
  topics,
  topic,
  setTopic,
  likedOnly,
  setLikedOnly,
  loading,
  reloading,
  error,
  onReloadApi,
  localPostsCount,
  apiPostsCount,
  activeFiltersLabel,
  hasActiveFilters,
  onResetFilters,
  onLike,
  onToggleSave,
  onAddComment,
  onEditPost,
  onDeletePost,
  onSharePost,
  onSelectTopic,
  onSelectAuthor,
}) {
  return (
    <section aria-label="Trang chủ">
      {showSearch && (
        <div className="ig-search-bar card">
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm bài viết, @username, #chủđề..."
            autoFocus
          />
          {searchQuery && (
            <button
              type="button"
              className="search-clear"
              onClick={() => onSearchChange("")}
              aria-label="Xóa tìm kiếm"
            >
              ×
            </button>
          )}
        </div>
      )}

      <StoryBar
        stories={stories}
        currentUser={currentUser}
        selectedLocation={selectedLocation}
        onAddStory={onAddStory}
        onMarkViewed={onMarkStoryViewed}
        onReactStory={onReactStory}
      />

      <div className="composer-toggle-bar">
        <Link to="/create" className="btn-primary router-btn-link">
          Tạo bài viết
        </Link>
        <button
          type="button"
          className="btn-secondary"
          onClick={onReloadApi}
          disabled={loading || reloading}
        >
          {reloading ? "Đang tải lại..." : "Tải lại từ API"}
        </button>
      </div>

      {loading && (
        <p className="api-status" role="status">
          Đang tải bài viết từ API...
        </p>
      )}
      {reloading && (
        <p className="api-status" role="status">
          Đang tải lại bài viết từ API...
        </p>
      )}
      {error && (
        <p className="api-error" role="alert">
          {error}. Đang dùng dữ liệu mẫu.
        </p>
      )}

      {showFeed ? (
        <>
          <div className="card feed-filter-bar filters">
            <div className="feed-filter-controls">
              <div className="topic-filter-group">
                <label htmlFor="topic-filter">Chủ đề: </label>
                <select
                  id="topic-filter"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                >
                  <option value="Tất cả">Tất cả</option>
                  {topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                  <option value="Công nghệ">Công nghệ</option>
                </select>
              </div>

              <label className="liked-filter-label">
                <input
                  type="checkbox"
                  checked={likedOnly}
                  onChange={(e) => setLikedOnly(e.target.checked)}
                />
                <span>Chỉ xem bài đã thích</span>
              </label>
            </div>

            <div className="feed-filter-meta">
              <span className="filter-counter">
                Đang hiển thị {filteredPosts.length}/{posts.length} bài viết
                {localPostsCount > 0 && ` (Cục bộ: ${localPostsCount}`}
                {apiPostsCount > 0 && ` · API: ${apiPostsCount}`}
                {localPostsCount > 0 && ")"}
              </span>
              {hasActiveFilters && (
                <button
                  type="button"
                  className="btn-link"
                  onClick={onResetFilters}
                >
                  Xóa bộ lọc
                </button>
              )}
            </div>
          </div>

          <NewsFeed
            posts={filteredPosts}
            currentUser={currentUser}
            activeFiltersLabel={activeFiltersLabel}
            hasActiveFilters={hasActiveFilters}
            onResetFilters={onResetFilters}
            onToggleLike={onLike}
            onToggleSave={onToggleSave}
            onAddComment={onAddComment}
            onEditPost={onEditPost}
            onDeletePost={onDeletePost}
            onSharePost={onSharePost}
            onSelectTopic={onSelectTopic}
            onSelectAuthor={onSelectAuthor}
          />
        </>
      ) : (
        <div className="card empty-state">
          <p>Bảng tin đang được ẩn.</p>
          <button
            type="button"
            className="btn-primary"
            onClick={onShowFeed}
          >
            Hiện bảng tin
          </button>
        </div>
      )}
    </section>
  );
}
