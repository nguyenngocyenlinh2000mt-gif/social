import { getInitials, getTopicStyle } from "../data/posts";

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
  onOpenProfileTab,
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
      {/* Standalone My Profile Card */}
      <div className="card ig-my-profile-card">
        <div className="ig-my-profile-cover" />

        <div className="ig-my-profile-body">
          <div className="ig-my-profile-avatar-wrap">
            <div className="ig-my-profile-ring">
              <div className="ig-story-ring-inner">
                {currentUser.avatarUrl ? (
                  <img
                    className="avatar ig-avatar-profile avatar-img"
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                  />
                ) : (
                  <div
                    className="avatar ig-avatar-profile"
                    style={{ background: currentUser.avatarColor }}
                  >
                    {getInitials(currentUser.name)}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="ig-my-profile-identity">
            <strong>{currentUser.handle}</strong>
            <span className="ig-my-profile-name">{currentUser.name}</span>
            <p className="ig-my-profile-bio">{currentUser.role}</p>
          </div>

          <div className="ig-my-profile-stats">
            <div className="ig-stat-box">
              <strong>{stats.totalCount}</strong>
              <span>Bài viết</span>
            </div>
            <div className="ig-stat-box">
              <strong>{stats.likedCount}</strong>
              <span>Lượt thích</span>
            </div>
            <div className="ig-stat-box">
              <strong>{stats.savedCount}</strong>
              <span>Đã lưu</span>
            </div>
          </div>

          <div className="ig-my-profile-actions">
            <button
              type="button"
              className="btn-primary btn-sm ig-profile-btn-main"
              onClick={onOpenEditProfile}
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
              </svg>
              <span>Chỉnh sửa hồ sơ</span>
            </button>

            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={onOpenProfileTab}
            >
              Xem trang
            </button>
          </div>
        </div>
      </div>

      {/* Separate Suggestions Card */}
      <div className="card ig-panel-card">
        <div className="ig-suggest-head">
          <span>Gợi ý cho bạn</span>
          <span className="ig-online-pill">{authors.length} thành viên</span>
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
                  className={`ig-follow-pill ${isSelected ? "active" : ""}`}
                  onClick={() => onSelectAuthor(member.name)}
                >
                  {isSelected ? "Đang lọc" : "Xem bài"}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Separate Topics Card */}
      <div className="card ig-panel-card">
        <div className="ig-suggest-head">
          <span>Khám phá chủ đề</span>
        </div>
        <div className="ig-topic-chips">
          {topicCounts.map((t) => {
            const style = getTopicStyle(t.name);
            const active = selectedTopic === t.name;
            return (
              <button
                key={t.name}
                type="button"
                className={`ig-topic-chip ${active ? "active" : ""}`}
                style={
                  active
                    ? {
                        color: style.color,
                        backgroundColor: style.bg,
                        borderColor: style.color,
                      }
                    : undefined
                }
                onClick={() => onSelectTopic(t.name)}
              >
                <span
                  className="ig-topic-dot"
                  style={{ backgroundColor: style.color }}
                  aria-hidden="true"
                />
                <span>#{t.name}</span>
                <span className="ig-topic-num">{t.count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <footer className="ig-side-footer">
        © 2026 LETTERS SOCIAL MINI · LỚP ỨNG DỤNG WEB
      </footer>
    </aside>
  );
}

export default SidebarRight;
