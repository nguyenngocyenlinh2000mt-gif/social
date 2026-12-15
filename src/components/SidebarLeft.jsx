import { getInitials } from "../data/posts";

function NavIcon({ id }) {
  if (id === "all") {
    return (
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    );
  }
  if (id === "liked") {
    return (
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    );
  }
  if (id === "saved") {
    return (
      <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function SidebarLeft({
  currentUser,
  stats,
  activeTab,
  onTabChange,
  sortBy,
  onSortChange,
  showFeed,
  onToggleFeed,
}) {
  const navItems = [
    { id: "all", label: "Tất cả bài viết", count: stats.totalCount },
    { id: "liked", label: "Đã thích", count: stats.likedCount },
    { id: "saved", label: "Đã lưu", count: stats.savedCount },
    { id: "mine", label: "Bài của tôi", count: stats.mineCount },
  ];

  return (
    <aside className="sidebar-left">
      <div className="card profile-card">
        <div className="profile-banner" />
        <div className="profile-body">
          <div
            className="avatar avatar-lg profile-avatar"
            style={{ background: currentUser.avatarColor }}
          >
            {getInitials(currentUser.name)}
          </div>
          <h2 className="profile-name">{currentUser.name}</h2>
          <p className="profile-handle">{currentUser.handle}</p>
          <p className="profile-role">{currentUser.role}</p>

          <div className="profile-stats">
            <div className="stat-item">
              <strong>{stats.mineCount}</strong>
              <span>Của tôi</span>
            </div>
            <div className="stat-item">
              <strong>{stats.totalCount}</strong>
              <span>Tổng bài</span>
            </div>
            <div className="stat-item">
              <strong>{stats.savedCount}</strong>
              <span>Đã lưu</span>
            </div>
          </div>
        </div>
      </div>

      <nav className="card nav-card" aria-label="Lọc bảng tin">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-btn ${activeTab === item.id ? "active" : ""}`}
            onClick={() => onTabChange(item.id)}
          >
            <span className="nav-btn-left">
              <NavIcon id={item.id} />
              <span>{item.label}</span>
            </span>
            <span className="nav-count">{item.count}</span>
          </button>
        ))}
      </nav>

      <div className="card controls-card">
        <div className="control-group">
          <label htmlFor="sort-select" className="control-label">
            Sắp xếp bảng tin
          </label>
          <select
            id="sort-select"
            className="select-input"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="newest">Mới nhất</option>
            <option value="likes">Nhiều lượt thích</option>
          </select>
        </div>

        <button
          type="button"
          className="btn-secondary full-width"
          onClick={onToggleFeed}
        >
          {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
        </button>
      </div>
    </aside>
  );
}

export default SidebarLeft;
