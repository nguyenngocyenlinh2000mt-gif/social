function Header({
  searchQuery,
  onSearchChange,
  theme,
  onToggleTheme,
  unreadCount,
  onToggleNotifications,
}) {
  return (
    <header className="ig-mobile-header">
      <div className="xmas-brand-inline">
        <span className="ig-logo">Letters</span>
        <span className="xmas-logo-badge" aria-hidden="true">🎄</span>
      </div>

      <div className="ig-mobile-search">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Tìm kiếm..."
          aria-label="Tìm kiếm bài viết"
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

      <div className="ig-mobile-actions">
        <button
          type="button"
          className="ig-icon-btn noti-btn"
          onClick={onToggleNotifications}
          aria-label="Thông báo"
        >
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          {unreadCount > 0 && <span className="noti-badge">{unreadCount}</span>}
        </button>

        <button
          type="button"
          className="ig-icon-btn"
          onClick={onToggleTheme}
          aria-label="Đổi giao diện"
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" />
              <line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
              <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" />
              <line x1="21" y1="12" x2="23" y2="12" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
