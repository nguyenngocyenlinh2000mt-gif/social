import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  currentUser,
  activeFiltersLabel,
  hasActiveFilters,
  onResetFilters,
  onToggleLike,
  onToggleSave,
  onAddComment,
  onEditPost,
  onDeletePost,
  onSharePost,
  onSelectTopic,
  onSelectAuthor,
}) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  return (
    <section className="feed" aria-label="Bảng tin">
      <div className="feed-header">
        <h2 className="feed-title">
          Bảng tin <span className="feed-count">{posts.length}</span>
        </h2>

        {hasActiveFilters && (
          <div className="filter-banner">
            <span className="filter-label">{activeFiltersLabel}</span>
            <button
              type="button"
              className="btn-link"
              onClick={onResetFilters}
            >
              Xóa bộ lọc
            </button>
          </div>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="card empty-state">
          <p>Không tìm thấy bài viết nào phù hợp.</p>
          {hasActiveFilters && (
            <button
              type="button"
              className="btn-primary"
              onClick={onResetFilters}
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      ) : (
        posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            currentUser={currentUser}
            onToggleLike={onToggleLike}
            onToggleSave={onToggleSave}
            onAddComment={onAddComment}
            onEditPost={onEditPost}
            onDeletePost={onDeletePost}
            onSharePost={onSharePost}
            onSelectTopic={onSelectTopic}
            onSelectAuthor={onSelectAuthor}
          />
        ))
      )}
    </section>
  );
}

export default NewsFeed;
