import { getInitials } from "../data/posts";

function SidebarRight({
  currentUser,
  stats,
  posts,
  topics,
  selectedTopic,
  onSelectTopic,
  selectedAuthor,
  onSelectAuthor,
  onOpenEditProfile,
}) {
  const topicCounts = topics.map((topic) => ({
    name: topic,
    count: posts.filter((p) => p.topic === topic).length,
  }));

  const authorMap = new Map();
  posts.forEach((p) => {
    const existing = authorMap.get(p.author);
    if (existing) {
      existing.count += 1;
    } else {
      authorMap.set(p.author, {
        name: p.author,
        handle: p.handle,
        avatarColor: p.avatarColor,
        count: 1,
      });
    }
  });
  const authors = Array.from(authorMap.values());

  return (
    <aside className="ig-right-col">
      <div className="ig-profile-switch">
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
        <div className="ig-profile-switch-info">
          <strong>{currentUser.handle}</strong>
          <span>{currentUser.name} · {currentUser.role}</span>
        </div>
        <button
          type="button"
          className="ig-follow-btn"
          onClick={onOpenEditProfile}
        >
          Chỉnh sửa
        </button>
      </div>

      <div className="ig-mini-stats-bar">
        <span><strong>{stats.totalCount}</strong> bài viết</span>
        <span>·</span>
        <span><strong>{stats.likedCount}</strong> lượt thích</span>
        <span>·</span>
        <span><strong>{stats.savedCount}</strong> đã lưu</span>
      </div>

      <div className="ig-suggest-section">
        <div className="ig-suggest-head">
          <span>Gợi ý cho bạn</span>
          <span className="ig-suggest-sub">{authors.length} thành viên</span>
        </div>

        <ul className="ig-suggest-list">
          {authors.map((member) => {
            const isSelected = selectedAuthor === member.name;
            return (
              <li key={member.name} className="ig-suggest-row">
                <div className="ig-suggest-left">
                  <div className="member-avatar-wrap">
                    <span
                      className="avatar avatar-sm"
                      style={{ background: member.avatarColor }}
                    >
                      {getInitials(member.name)}
                    </span>
                    <span className="online-dot" aria-hidden="true" />
                  </div>
                  <div className="ig-suggest-meta">
                    <strong>{member.handle}</strong>
                    <span>{member.name} · {member.count} bài</span>
                  </div>
                </div>
                <button
                  type="button"
                  className={`ig-follow-btn ${isSelected ? "active" : ""}`}
                  onClick={() => onSelectAuthor(member.name)}
                >
                  {isSelected ? "Đang lọc" : "Xem bài"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="ig-suggest-section">
        <div className="ig-suggest-head">
          <span>Khám phá chủ đề</span>
        </div>
        <div className="ig-topic-chips">
          {topicCounts.map((t) => (
            <button
              key={t.name}
              type="button"
              className={`ig-topic-chip ${selectedTopic === t.name ? "active" : ""}`}
              onClick={() => onSelectTopic(t.name)}
            >
              #{t.name} <span>{t.count}</span>
            </button>
          ))}
        </div>
      </div>

      <footer className="ig-side-footer">
        © 2026 LETTERS SOCIAL MINI · LỚP ỨNG DỤNG WEB
      </footer>
    </aside>
  );
}

export default SidebarRight;
