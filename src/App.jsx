import { useEffect, useMemo, useRef, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Navigation from "./components/Navigation";
import SidebarLeft from "./components/SidebarLeft";
import SidebarRight from "./components/SidebarRight";
import EditProfileModal from "./components/EditProfileModal";
import Snowfall from "./components/Snowfall";
import HomePage from "./pages/HomePage";
import CreatePostPage from "./pages/CreatePostPage";
import MapPage from "./pages/MapPage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import { getPosts, sendPost } from "./services/postService";
import {
  CURRENT_USER,
  INITIAL_NOTIFICATIONS,
  INITIAL_STORIES,
  POST_CARD_THEMES,
  TOPICS,
  initialPosts,
} from "./data/posts";
import "./App.css";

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
    if (
      parsed &&
      typeof parsed.name === "string" &&
      typeof parsed.handle === "string"
    ) {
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
  const [showNoti, setShowNoti] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [sortBy, setSortBy] = useState("newest");
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const toastTimerRef = useRef(null);

  const navigate = useNavigate();
  const routerLocation = useLocation();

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
    const controller = new AbortController();
    async function loadPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        if (!controller.signal.aborted) {
          setPosts((current) => [
            ...current.filter((p) => !String(p.id).startsWith("api-")),
            ...apiPosts,
          ]);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Không tải được bài viết");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadPosts();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    document.title = `Letters Social Mini - ${posts.length} bài viết`;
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

  async function handleReloadApi() {
    if (reloading) return;
    try {
      setReloading(true);
      setError("");
      const apiPosts = await getPosts();
      setPosts((current) => [
        ...current.filter((p) => !String(p.id).startsWith("api-")),
        ...apiPosts,
      ]);
      showToast("Đã tải lại bài viết từ API!");
    } catch (err) {
      setError(err.message || "Không tải được bài viết");
    } finally {
      setReloading(false);
    }
  }

  async function handleCreatePost({
    content,
    topic,
    feeling,
    imageUrl,
    attachments,
  }) {
    try {
      setSending(true);
      setSendError("");
      await sendPost({ topic, content });
      const newPost = {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2)}`,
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
        location: selectedLocation,
        likes: 0,
        liked: false,
        saved: false,
        isMine: true,
        comments: [],
      };
      setPosts((prev) => [newPost, ...prev]);
      setSelectedLocation(null);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      if (activeTab === "liked" || activeTab === "saved") {
        setActiveTab("all");
      }
      pushNotification(`${currentUser.handle} vừa đăng bài mới ở #${topic}`);
      showToast("Đã chia sẻ bài viết mới!");
      navigate("/");
      return true;
    } catch (err) {
      setSendError(err.message || "Gửi bài viết thất bại");
      return false;
    } finally {
      setSending(false);
    }
  }

  function handleToggleLike(id) {
    setPosts((current) =>
      current.map((post) =>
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
    setSelectedTopic((prev) => (prev === topic ? "Tất cả" : topic));
    if (routerLocation.pathname !== "/") {
      navigate("/");
    }
  }

  function handleSelectAuthor(author) {
    setSelectedAuthor((prev) => (prev === author ? null : author));
    if (routerLocation.pathname !== "/") {
      navigate("/");
    }
  }

  function handleResetFilters() {
    setSearchQuery("");
    setActiveTab("all");
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
    setSelectedAuthor(null);
  }

  function handleChooseLocation(loc) {
    setSelectedLocation(loc);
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

  const minePosts = useMemo(
    () => posts.filter((p) => p.isMine),
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = posts.filter((post) => {
      if (activeTab === "liked" && !post.liked) return false;
      if (activeTab === "saved" && !post.saved) return false;
      if (activeTab === "mine" && !post.isMine) return false;
      if (selectedTopic !== "Tất cả" && post.topic !== selectedTopic)
        return false;
      if (likedOnly && !post.liked) return false;
      if (selectedAuthor && post.author !== selectedAuthor) return false;

      if (query) {
        const hay =
          `${post.author} ${post.handle} ${post.topic} ${post.content}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (sortBy === "likes") {
      return [...list].sort((a, b) => b.likes - a.likes);
    }
    return list;
  }, [
    posts,
    activeTab,
    selectedTopic,
    likedOnly,
    selectedAuthor,
    searchQuery,
    sortBy,
  ]);

  const filterParts = [];
  if (activeTab === "liked" || likedOnly) filterParts.push("Đã thích");
  if (activeTab === "saved") filterParts.push("Đã lưu");
  if (activeTab === "mine") filterParts.push("Trang cá nhân");
  if (selectedTopic !== "Tất cả") filterParts.push(`#${selectedTopic}`);
  if (selectedAuthor) filterParts.push(selectedAuthor);
  if (searchQuery.trim()) filterParts.push(`"${searchQuery.trim()}"`);

  const apiPostsCount = useMemo(
    () => posts.filter((p) => String(p.id).startsWith("api-")).length,
    [posts]
  );
  const localPostsCount = posts.length - apiPostsCount;

  const hasActiveFilters = filterParts.length > 0;
  const activeFiltersLabel = `Đang lọc: ${filterParts.join(" · ")}`;

  const sidebarActiveTab =
    routerLocation.pathname === "/profile"
      ? "mine"
      : routerLocation.pathname === "/"
        ? activeTab
        : "";

  return (
    <div className="ig-shell">
      <Snowfall />
      <div className="xmas-garland-bar" aria-hidden="true" />
      <Header
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (routerLocation.pathname !== "/") navigate("/");
        }}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        unreadCount={unreadCount}
        onToggleNotifications={() => setShowNoti((prev) => !prev)}
      />

      <SidebarLeft
        currentUser={currentUser}
        stats={stats}
        activeTab={sidebarActiveTab}
        onTabChange={(tab) => {
          setShowNoti(false);
          if (tab === "mine") {
            navigate("/profile");
          } else {
            setActiveTab(tab);
            navigate("/");
          }
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
        showFeed={showFeed}
        onToggleFeed={() => setShowFeed((prev) => !prev)}
        showSearch={showSearch}
        onToggleSearch={() => {
          setShowSearch((prev) => !prev);
          if (routerLocation.pathname !== "/") navigate("/");
        }}
        showComposer={routerLocation.pathname === "/create"}
        onToggleComposer={() =>
          navigate(routerLocation.pathname === "/create" ? "/" : "/create")
        }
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
        <main className="ig-feed-col container">
          <Navigation />

          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  posts={posts}
                  filteredPosts={filteredPosts}
                  currentUser={currentUser}
                  stories={stories}
                  selectedLocation={selectedLocation}
                  onAddStory={handleAddStory}
                  onMarkStoryViewed={handleMarkStoryViewed}
                  onReactStory={handleReactStory}
                  showSearch={showSearch}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  showFeed={showFeed}
                  onShowFeed={() => setShowFeed(true)}
                  topics={TOPICS}
                  topic={selectedTopic}
                  setTopic={setSelectedTopic}
                  likedOnly={likedOnly}
                  setLikedOnly={setLikedOnly}
                  loading={loading}
                  reloading={reloading}
                  error={error}
                  onReloadApi={handleReloadApi}
                  localPostsCount={localPostsCount}
                  apiPostsCount={apiPostsCount}
                  activeFiltersLabel={activeFiltersLabel}
                  hasActiveFilters={hasActiveFilters}
                  onResetFilters={handleResetFilters}
                  onLike={handleToggleLike}
                  onToggleSave={handleToggleSave}
                  onAddComment={handleAddComment}
                  onEditPost={handleEditPost}
                  onDeletePost={handleDeletePost}
                  onSharePost={handleSharePost}
                  onSelectTopic={handleSelectTopic}
                  onSelectAuthor={handleSelectAuthor}
                />
              }
            />
            <Route
              path="/create"
              element={
                <CreatePostPage
                  currentUser={currentUser}
                  topics={TOPICS}
                  onAddPost={handleCreatePost}
                  sending={sending}
                  sendError={sendError}
                  selectedLocation={selectedLocation}
                  onClearLocation={() => setSelectedLocation(null)}
                />
              }
            />
            <Route
              path="/map"
              element={
                <MapPage
                  selectedLocation={selectedLocation}
                  onChooseLocation={handleChooseLocation}
                />
              }
            />
            <Route
              path="/profile"
              element={
                <ProfilePage
                  currentUser={currentUser}
                  stats={stats}
                  minePosts={minePosts}
                  onOpenEditProfile={() => setShowEditProfile(true)}
                  onToggleLike={handleToggleLike}
                  onToggleSave={handleToggleSave}
                  onAddComment={handleAddComment}
                  onEditPost={handleEditPost}
                  onDeletePost={handleDeletePost}
                  onSharePost={handleSharePost}
                  onSelectTopic={handleSelectTopic}
                  onSelectAuthor={handleSelectAuthor}
                />
              }
            />
            <Route path="/about" element={<AboutPage />} />
            <Route
              path="*"
              element={
                <div className="card empty-state">
                  <p>Không tìm thấy trang.</p>
                  <Link to="/" className="btn-primary router-btn-link">
                    Về trang chủ
                  </Link>
                </div>
              }
            />
          </Routes>

          <Footer />
        </main>

        <SidebarRight
          currentUser={currentUser}
          stats={stats}
          posts={posts}
          topics={TOPICS}
          selectedTopic={selectedTopic === "Tất cả" ? null : selectedTopic}
          onSelectTopic={handleSelectTopic}
          selectedAuthor={selectedAuthor}
          onSelectAuthor={handleSelectAuthor}
          onOpenEditProfile={() => setShowEditProfile(true)}
          onOpenProfileTab={() => {
            setShowNoti(false);
            navigate("/profile");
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
