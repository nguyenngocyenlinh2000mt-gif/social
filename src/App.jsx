import { useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header";
import SidebarLeft from "./components/SidebarLeft";
import StoryBar from "./components/StoryBar";
import CreatePost from "./components/CreatePost";
import NewsFeed from "./components/NewsFeed";
import SidebarRight from "./components/SidebarRight";
import EditProfileModal from "./components/EditProfileModal";
import Snowfall from "./components/Snowfall";
import MapView from "./components/MapView";
import {
  CURRENT_USER,
  INITIAL_NOTIFICATIONS,
  INITIAL_STORIES,
  POST_CARD_THEMES,
  TOPICS,
  getInitials,
  initialPosts,
} from "./data/posts";

const THEME_KEY = "letters_social_theme_v1";
const PROFILE_KEY = "letters_social_profile_v1";

function loadInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function loadInitialProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_KEY);
    if (!raw) return CURRENT_USER;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.name === "string" && typeof parsed.handle === "string") {
      return { ...CURRENT_USER, ...parsed };
    }
    return CURRENT_USER;
  } catch {
    return CURRENT_USER;
  }
}

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [currentUser, setCurrentUser] = useState(loadInitialProfile);
  const [stories, setStories] = useState(INITIAL_STORIES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(loadInitialTheme);
  const [showFeed, setShowFeed] = useState(true);
  const [showSearch, setShowSearch] = useState(false);
  const [showComposer, setShowComposer] = useState(true);
  const [showNoti, setShowNoti] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [sortBy, setSortBy] = useState("newest");
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [postLocation, setPostLocation] = useState(null);
  const toastTimerRef = useRef(null);

  console.log("Render App");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(currentUser));
    } catch {
      // Ignore storage errors
    }
  }, [currentUser]);

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  function showToast(message) {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }

  function pushNotification(text) {
    setNotifications((prev) => [
      { id: Date.now(), text, time: "Vừa xong", unread: true },
      ...prev.slice(0, 9),
    ]);
  }

  function handleToggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  function handleMarkAllRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  }

  function handleSaveProfile(updated) {
    setCurrentUser(updated);
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
    setPosts((prev) =>
      prev.map((p) =>
        p.isMine
          ? {
              ...p,
              author: updated.name,
              handle: updated.handle,
              avatarColor: updated.avatarColor,
              avatarUrl: updated.avatarUrl,
            }
          : p
      )
    );
    setStories((prev) =>
      prev.map((s) =>
        s.isMine
          ? {
              ...s,
              author: updated.name,
              handle: updated.handle,
              avatarColor: updated.avatarColor,
            }
          : s
      )
    );
    setShowEditProfile(false);
    showToast("Đã cập nhật hồ sơ cá nhân!");
  }

  function handleAddStory({ text, emoji, bg, imageUrl, location }) {
    const newStory = {
      id: Date.now(),
      author: currentUser.name,
      handle: currentUser.handle,
      avatarColor: currentUser.avatarColor,
      time: "Vừa xong",
      bg,
      emoji,
      text,
      imageUrl: imageUrl || "",
      location: location || null,
      viewed: false,
      isMine: true,
    };
    setStories((prev) => [newStory, ...prev]);
    pushNotification(`${currentUser.handle} vừa đăng một tin mới`);
    showToast("Đã đăng tin mới!");
  }

  function handleMarkStoryViewed(id) {
    setStories((prev) =>
      prev.map((s) => (s.id === id ? { ...s, viewed: true } : s))
    );
  }

  function handleReactStory(author, emoji) {
    showToast(`Đã thả ${emoji} cho tin của ${author}`);
  }

  function handleCreatePost({ content, topic, feeling, imageUrl, attachments }) {
    const newPost = {
      id: Date.now(),
      author: currentUser.name,
      handle: currentUser.handle,
      avatarColor: currentUser.avatarColor,
      avatarUrl: currentUser.avatarUrl,
      cardBg: POST_CARD_THEMES[posts.length % POST_CARD_THEMES.length],
      time: "Vừa xong",
      topic,
      feeling: feeling || null,
      content,
      imageUrl,
      attachments: attachments || [],
      location: postLocation || null,
      likes: 0,
      liked: false,
      saved: false,
      isMine: true,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setPostLocation(null);
    setShowFeed(true);
    if (activeTab === "liked" || activeTab === "saved") {
      setActiveTab("all");
    }
    pushNotification(`${currentUser.handle} vừa đăng bài mới ở #${topic}`);
    showToast("Đã chia sẻ bài viết mới!");
  }

  function handleToggleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: Math.max(0, post.likes + (post.liked ? -1 : 1)),
            }
          : post
      )
    );
  }

  function handleToggleSave(id) {
    const target = posts.find((p) => p.id === id);
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, saved: !post.saved } : post
      )
    );
    if (target) {
      showToast(target.saved ? "Đã bỏ lưu bài viết" : "Đã lưu vào bộ sưu tập!");
    }
  }

  function handleAddComment(postId, text) {
    const newComment = {
      id: Date.now(),
      author: currentUser.name,
      time: "Vừa xong",
      text,
    };
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, comments: [...post.comments, newComment] }
          : post
      )
    );
    showToast("Đã đăng bình luận!");
  }

  function handleEditPost(id, newContent) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, content: newContent, edited: true } : post
      )
    );
    showToast("Đã cập nhật bài viết!");
  }

  function handleDeletePost(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
    showToast("Đã xóa bài viết");
  }

  function handleSharePost(post) {
    const shareText = `${post.handle} (#${post.topic}): "${post.content}"`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToast("Đã sao chép bài viết để chia sẻ!");
  }

  function handleSelectTopic(topic) {
    setSelectedTopic((prev) => (prev === topic ? null : topic));
  }

  function handleSelectAuthor(author) {
    setSelectedAuthor((prev) => (prev === author ? null : author));
  }

  function handleResetFilters() {
    setSearchQuery("");
    setActiveTab("all");
    setSelectedTopic(null);
    setSelectedAuthor(null);
  }

  const unreadCount = notifications.filter((n) => n.unread).length;

  const stats = useMemo(() => {
    return {
      totalCount: posts.length,
      mineCount: posts.filter((p) => p.isMine).length,
      likedCount: posts.filter((p) => p.liked).length,
      savedCount: posts.filter((p) => p.saved).length,
    };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = posts.filter((post) => {
      if (activeTab === "liked" && !post.liked) return false;
      if (activeTab === "saved" && !post.saved) return false;
      if (activeTab === "mine" && !post.isMine) return false;
      if (selectedTopic && post.topic !== selectedTopic) return false;
      if (selectedAuthor && post.author !== selectedAuthor) return false;

      if (query) {
        const hay = `${post.author} ${post.handle} ${post.topic} ${post.content}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === "likes") {
      return [...list].sort((a, b) => b.likes - a.likes);
    }
    return list;
  }, [posts, activeTab, selectedTopic, selectedAuthor, searchQuery, sortBy]);

  const filterParts = [];
  if (activeTab === "liked") filterParts.push("Đã thích");
  if (activeTab === "saved") filterParts.push("Đã lưu");
  if (activeTab === "mine") filterParts.push("Trang cá nhân");
  if (selectedTopic) filterParts.push(`#${selectedTopic}`);
  if (selectedAuthor) filterParts.push(selectedAuthor);
  if (searchQuery.trim()) filterParts.push(`"${searchQuery.trim()}"`);

  const hasActiveFilters = filterParts.length > 0;
  const activeFiltersLabel = `Đang lọc: ${filterParts.join(" · ")}`;

  return (
    <div className="ig-shell">
      <Snowfall />
      <div className="xmas-garland-bar" aria-hidden="true" />
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        unreadCount={unreadCount}
        onToggleNotifications={() => setShowNoti((prev) => !prev)}
      />

      <SidebarLeft
        currentUser={currentUser}
        stats={stats}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setShowNoti(false);
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
        showFeed={showFeed}
        onToggleFeed={() => setShowFeed((prev) => !prev)}
        showSearch={showSearch}
        onToggleSearch={() => setShowSearch((prev) => !prev)}
        showComposer={showComposer}
        onToggleComposer={() => setShowComposer((prev) => !prev)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        unreadCount={unreadCount}
        showNoti={showNoti}
        onToggleNoti={() => setShowNoti((prev) => !prev)}
      />

      {showNoti && (
        <div
          className="ig-noti-drawer card"
          role="region"
          aria-label="Thông báo hoạt động"
        >
          <div className="noti-popover-head">
            <strong>Thông báo</strong>
            <div className="noti-head-actions">
              {unreadCount > 0 && (
                <button
                  type="button"
                  className="btn-link"
                  onClick={handleMarkAllRead}
                >
                  Đánh dấu đã đọc
                </button>
              )}
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setShowNoti(false)}
                aria-label="Đóng thông báo"
              >
                ×
              </button>
            </div>
          </div>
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
        </div>
      )}

      <div className="ig-main-area">
        <main className="ig-feed-col">
          {showSearch && (
            <div className="ig-search-bar card">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm bài viết, @username, #chủđề..."
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setSearchQuery("")}
                  aria-label="Xóa tìm kiếm"
                >
                  ×
                </button>
              )}
            </div>
          )}

          {activeTab === "mine" && (
            <section className="card ig-profile-banner-card" aria-label="Hồ sơ cá nhân">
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
                    onClick={() => setShowEditProfile(true)}
                  >
                    Chỉnh sửa trang cá nhân
                  </button>
                </div>

                <div className="ig-profile-counts">
                  <span><strong>{stats.mineCount}</strong> bài viết</span>
                  <span><strong>{stats.likedCount}</strong> lượt thích</span>
                  <span><strong>{stats.savedCount}</strong> đã lưu</span>
                </div>

                <div className="ig-profile-bio">
                  <strong>{currentUser.name}</strong>
                  <p>{currentUser.role}</p>
                </div>
              </div>
            </section>
          )}

          <StoryBar
            stories={stories}
            currentUser={currentUser}
            selectedLocation={selectedLocation}
            onAddStory={handleAddStory}
            onMarkViewed={handleMarkStoryViewed}
            onReactStory={handleReactStory}
          />

          <div className="map-toolbar">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowComposer((v) => !v)}
            >
              {showComposer ? "Ẩn tạo bài viết" : "Tạo bài viết"}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowFeed((v) => !v)}
            >
              {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setShowMap((v) => !v)}
            >
              {showMap ? "Ẩn bản đồ" : "Hiện bản đồ"}
            </button>
          </div>

          {showMap && (
            <section className="map-panel">
              <h2>Bản đồ cộng đồng Letters Social Mini</h2>
              <MapView onLocationChange={setSelectedLocation} />
              {selectedLocation ? (
                <div className="map-location-info">
                  <p>
                    <strong>Đã chọn:</strong>{" "}
                    {selectedLocation.placeName ? (
                      <>
                        {selectedLocation.placeName} (
                        {selectedLocation.lat.toFixed(5)},{" "}
                        {selectedLocation.lng.toFixed(5)})
                      </>
                    ) : (
                      <>
                        {selectedLocation.lat.toFixed(5)},{" "}
                        {selectedLocation.lng.toFixed(5)}
                      </>
                    )}
                  </p>
                  <button
                    type="button"
                    className="btn-primary btn-sm"
                    onClick={() => {
                      setPostLocation(selectedLocation);
                      setShowComposer(true);
                      showToast("Đã gắn vị trí này cho bài đăng mới!");
                    }}
                  >
                    Sử dụng vị trí này cho bài đăng
                  </button>
                </div>
              ) : (
                <p>Nhấn vào bản đồ để chọn vị trí.</p>
              )}
            </section>
          )}

          {postLocation && showComposer && (
            <div className="card attached-location-banner">
              <span>
                📍 Vị trí sẽ đính kèm bài đăng:{" "}
                {postLocation.placeName
                  ? `${postLocation.placeName} (${postLocation.lat.toFixed(5)}, ${postLocation.lng.toFixed(5)})`
                  : `${postLocation.lat.toFixed(5)}, ${postLocation.lng.toFixed(5)}`}
              </span>
              <button
                type="button"
                className="btn-link"
                onClick={() => setPostLocation(null)}
              >
                Bỏ vị trí
              </button>
            </div>
          )}

          {showComposer && (
            <CreatePost
              currentUser={currentUser}
              topics={TOPICS}
              onCreatePost={handleCreatePost}
            />
          )}

          {showFeed ? (
            <NewsFeed
              posts={filteredPosts}
              currentUser={currentUser}
              activeFiltersLabel={activeFiltersLabel}
              hasActiveFilters={hasActiveFilters}
              onResetFilters={handleResetFilters}
              onToggleLike={handleToggleLike}
              onToggleSave={handleToggleSave}
              onAddComment={handleAddComment}
              onEditPost={handleEditPost}
              onDeletePost={handleDeletePost}
              onSharePost={handleSharePost}
              onSelectTopic={handleSelectTopic}
              onSelectAuthor={handleSelectAuthor}
            />
          ) : (
            <div className="card empty-state">
              <p>Bảng tin đang được ẩn.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setShowFeed(true)}
              >
                Hiện bảng tin
              </button>
            </div>
          )}
        </main>

        <SidebarRight
          currentUser={currentUser}
          stats={stats}
          posts={posts}
          topics={TOPICS}
          selectedTopic={selectedTopic}
          onSelectTopic={handleSelectTopic}
          selectedAuthor={selectedAuthor}
          onSelectAuthor={handleSelectAuthor}
          onOpenEditProfile={() => setShowEditProfile(true)}
          onOpenProfileTab={() => {
            setActiveTab("mine");
            setShowNoti(false);
          }}
        />
      </div>

      {showEditProfile && (
        <EditProfileModal
          currentUser={currentUser}
          onSave={handleSaveProfile}
          onClose={() => setShowEditProfile(false)}
        />
      )}

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
