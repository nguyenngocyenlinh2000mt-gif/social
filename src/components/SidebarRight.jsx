import { getInitials, getTopicStyle } from "../data/posts";

function SidebarRight({
  posts,
  topics,
  selectedTopic,
  onSelectTopic,
  selectedAuthor,
  onSelectAuthor,
}) {
  const topicCounts = topics.map((topic) => ({
    name: topic,
    count: posts.filter((p) => p.topic === topic).length,
  }));
  const maxTopicCount = Math.max(1, ...topicCounts.map((t) => t.count));

  const topPost = posts.reduce(
    (best, current) => (!best || current.likes > best.likes ? current : best),
    null
  );

  const authorMap = new Map();
  posts.forEach((p) => {
    const existing = authorMap.get(p.author);
    if (existing) {
      existing.count += 1;
    } else {
      authorMap.set(p.author, {
        name: p.author,
        handle: p.handle,
        avatarColor: p.avatarColor || "linear-gradient(135deg, #4f46e5, #2563eb)",
        count: 1,
      });
    }
  });
  const authors = Array.from(authorMap.values());

  return (
    <aside className="sidebar-right">
      {topPost && (
        <div className="card side-card spotlight-card">
          <div className="spotlight-head">
            <span className="spotlight-badge">Nổi bật nhất</span>
            <span className="spotlight-likes">❤️ {topPost.likes}</span>
          </div>
          <p className="spotlight-text">{topPost.content}</p>
          <button
            type="button"
            className="spotlight-author"
            onClick={() => onSelectAuthor(topPost.author)}
          >
            <span
              className="avatar avatar-xs"
              style={{ background: topPost.avatarColor }}
            >
              {getInitials(topPost.author)}
            </span>
            <span>{topPost.author}</span>
          </button>
        </div>
      )}

      <div className="card side-card">
        <h3 className="side-title">Chủ đề nổi bật</h3>
        <div className="topic-list">
          {topicCounts.map((t) => {
            const style = getTopicStyle(t.name);
            const widthPct = Math.round((t.count / maxTopicCount) * 100);
            return (
              <button
                key={t.name}
                type="button"
                className={`topic-row ${selectedTopic === t.name ? "active" : ""}`}
                onClick={() => onSelectTopic(t.name)}
              >
                <div className="topic-row-top">
                  <span className="topic-name-wrap">
                    <span
                      className="topic-dot"
                      style={{ backgroundColor: style.color }}
                      aria-hidden="true"
                    />
                    <span>#{t.name}</span>
                  </span>
                  <span className="topic-count">{t.count} bài</span>
                </div>
                <div className="topic-bar-track" aria-hidden="true">
                  <div
                    className="topic-bar-fill"
                    style={{ width: `${widthPct}%`, backgroundColor: style.color }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="card side-card">
        <div className="side-title-row">
          <h3 className="side-title">Thành viên lớp</h3>
          <span className="online-pill">{authors.length} online</span>
        </div>
        <ul className="member-list">
          {authors.map((member) => (
            <li key={member.name}>
              <button
                type="button"
                className={`member-btn ${selectedAuthor === member.name ? "active" : ""}`}
                onClick={() => onSelectAuthor(member.name)}
              >
                <div className="member-avatar-wrap">
                  <span
                    className="avatar avatar-sm"
                    style={{ background: member.avatarColor }}
                  >
                    {getInitials(member.name)}
                  </span>
                  <span className="online-dot" aria-hidden="true" />
                </div>
                <div className="member-info">
                  <strong>{member.name}</strong>
                  <span>{member.handle} · {member.count} bài</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default SidebarRight;
