import { useState } from "react";
import { getInitials } from "../data/posts";

function Header({
  searchQuery,
  onSearchChange,
  totalPosts,
  currentUser,
  theme,
  onToggleTheme,
  notifications,
  onMarkAllRead,
}) {
  const [showNoti, setShowNoti] = useState(false);
  const unreadCount = notifications.filter((n) => n.unread).length;

  function handleToggleNoti() {
    setShowNoti((prev) => !prev);
  }

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">Letters Social</span>
            <span className="brand-badge">Mini</span>
          </div>
        </div>

        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm bài viết, tác giả, chủ đề..."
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

        <div className="topbar-right">
          <div className="noti-wrap">
            <button
              type="button"
              className={`theme-toggle noti-btn ${showNoti ? "is-open" : ""}`}
              onClick={handleToggleNoti}
              title="Thông báo hoạt động"
              aria-label="Thông báo"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              {unreadCount > 0 && (
                <span className="noti-badge">{unreadCount}</span>
              )}
            </button>

            {showNoti && (
              <div className="card noti-popover" role="region" aria-label="Danh sách thông báo">
                <div className="noti-popover-head">
                  <strong>Thông báo</strong>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      className="btn-link"
                      onClick={onMarkAllRead}
                    >
                      Đánh dấu đã đọc
                    </button>
                  )}
                </div>
                {notifications.length === 0 ? (
                  <p className="noti-empty">Chưa có thông báo nào.</p>
                ) : (
                  <ul className="noti-list">
                    {notifications.map((item) => (
                      <li
                        key={item.id}
                        className={`noti-item ${item.unread ? "unread" : ""}`}
                      >
                        <span className="noti-dot" aria-hidden="true" />
                        <div>
                          <p>{item.text}</p>
                          <span>{item.time}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            title={theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
            aria-label="Đổi giao diện sáng tối"
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <div className="user-pill">
            <span
              className="avatar avatar-sm"
              style={{ background: currentUser.avatarColor }}
            >
              {getInitials(currentUser.name)}
            </span>
            <span className="user-pill-name">{currentUser.name}</span>
            <span className="post-count-badge">{totalPosts} bài</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
