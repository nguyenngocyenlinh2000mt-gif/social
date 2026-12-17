import { getInitials } from "../data/posts";

function SidebarLeft({
  currentUser,
  stats,
  activeTab,
  onTabChange,
  sortBy,
  onSortChange,
  showFeed,
  onToggleFeed,
  showSearch,
  onToggleSearch,
  showComposer,
  onToggleComposer,
  theme,
  onToggleTheme,
  unreadCount,
  showNoti,
  onToggleNoti,
}) {
  return (
    <aside className="ig-sidebar" aria-label="Điều hướng chính">
      <div className="ig-sidebar-top">
        <button
          type="button"
          className="ig-brand-btn"
          onClick={() => onTabChange("all")}
        >
          <span className="ig-logo">Letters</span>
          <span className="xmas-logo-badge" aria-hidden="true">🎄 Noel</span>
        </button>

        <nav className="ig-nav">
          <button
            type="button"
            className={`ig-nav-item ${activeTab === "all" && !showSearch ? "active" : ""}`}
            onClick={() => onTabChange("all")}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill={activeTab === "all" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span className="ig-nav-label">Trang chủ</span>
            <span className="ig-nav-pill">{stats.totalCount}</span>
          </button>

          <button
            type="button"
            className={`ig-nav-item ${showSearch ? "active" : ""}`}
            onClick={onToggleSearch}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth={showSearch ? "2.6" : "2"} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <span className="ig-nav-label">Tìm kiếm</span>
          </button>

          <button
            type="button"
            className={`ig-nav-item ${activeTab === "liked" ? "active" : ""}`}
            onClick={() => onTabChange("liked")}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill={activeTab === "liked" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span className="ig-nav-label">Đã thích</span>
            <span className="ig-nav-pill">{stats.likedCount}</span>
          </button>

          <button
            type="button"
            className={`ig-nav-item ${activeTab === "saved" ? "active" : ""}`}
            onClick={() => onTabChange("saved")}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill={activeTab === "saved" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
            </svg>
            <span className="ig-nav-label">Đã lưu</span>
            <span className="ig-nav-pill">{stats.savedCount}</span>
          </button>

          <button
            type="button"
            className={`ig-nav-item ${showNoti ? "active" : ""}`}
            onClick={onToggleNoti}
          >
            <span className="ig-nav-icon-wrap">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {unreadCount > 0 && <span className="ig-red-dot" />}
            </span>
            <span className="ig-nav-label">Thông báo</span>
            {unreadCount > 0 && (
              <span className="ig-nav-pill is-red">{unreadCount}</span>
            )}
          </button>

          <button
            type="button"
            className={`ig-nav-item ${showComposer ? "active" : ""}`}
            onClick={onToggleComposer}
          >
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="4" ry="4" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            <span className="ig-nav-label">Tạo bài viết</span>
          </button>

          <button
            type="button"
            className={`ig-nav-item ${activeTab === "mine" ? "active" : ""}`}
            onClick={() => onTabChange("mine")}
          >
            {currentUser.avatarUrl ? (
              <img
                className="avatar avatar-nav avatar-img"
                src={currentUser.avatarUrl}
                alt={currentUser.name}
              />
            ) : (
              <span
                className="avatar avatar-nav"
                style={{ background: currentUser.avatarColor }}
              >
                {getInitials(currentUser.name)}
              </span>
            )}
            <span className="ig-nav-label">Trang cá nhân</span>
            <span className="ig-nav-pill">{stats.mineCount}</span>
          </button>
        </nav>
      </div>

      <div className="ig-sidebar-bottom">
        <div className="ig-control-row">
          <label htmlFor="sort-select" className="ig-sort-label">
            Sắp xếp
          </label>
          <select
            id="sort-select"
            className="ig-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="newest">Mới nhất</option>
            <option value="likes">Phổ biến</option>
          </select>
        </div>

        <button
          type="button"
          className="ig-nav-item ig-nav-compact"
          onClick={onToggleTheme}
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
          <span className="ig-nav-label">
            {theme === "dark" ? "Giao diện sáng" : "Giao diện tối"}
          </span>
        </button>

        <button
          type="button"
          className="ig-nav-item ig-nav-compact"
          onClick={onToggleFeed}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {showFeed ? (
              <>
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </>
            ) : (
              <>
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </>
            )}
          </svg>
          <span className="ig-nav-label">
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </span>
        </button>
      </div>
    </aside>
  );
}

export default SidebarLeft;
