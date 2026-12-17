import { useEffect, useMemo, useRef, useState } from "react";
import Header from "./components/Header";
import SidebarLeft from "./components/SidebarLeft";
import StoryBar from "./components/StoryBar";
import CreatePost from "./components/CreatePost";
import NewsFeed from "./components/NewsFeed";
import SidebarRight from "./components/SidebarRight";
import Footer from "./components/Footer";
import {
  CURRENT_USER,
  INITIAL_NOTIFICATIONS,
  INITIAL_STORIES,
  TOPICS,
  initialPosts,
} from "./data/posts";

const THEME_KEY = "letters_social_theme_v1";

function loadInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [stories, setStories] = useState(INITIAL_STORIES);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [toast, setToast] = useState(null);
  const [theme, setTheme] = useState(loadInitialTheme);
  const [showFeed, setShowFeed] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [sortBy, setSortBy] = useState("newest");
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

  function handleAddStory({ text, emoji, bg }) {
    const newStory = {
      id: Date.now(),
      author: CURRENT_USER.name,
      handle: CURRENT_USER.handle,
      avatarColor: CURRENT_USER.avatarColor,
      time: "Vừa xong",
      bg,
      emoji,
      text,
      viewed: false,
    };
    setStories((prev) => [newStory, ...prev]);
    pushNotification("Bạn vừa đăng một khoảnh khắc mới");
    showToast("Đã đăng khoảnh khắc mới!");
  }

  function handleMarkStoryViewed(id) {
    setStories((prev) =>
      prev.map((s) => (s.id === id ? { ...s, viewed: true } : s))
    );
  }

  function handleReactStory(author, emoji) {
    showToast(`Đã thả ${emoji} cho tin của ${author}`);
  }

  function handleCreatePost({ content, topic, feeling, imageUrl }) {
    const newPost = {
      id: Date.now(),
      author: CURRENT_USER.name,
      handle: CURRENT_USER.handle,
      avatarColor: CURRENT_USER.avatarColor,
      time: "Vừa xong",
      topic,
      feeling: feeling || null,
      content,
      imageUrl,
      likes: 0,
      liked: false,
      saved: false,
      isMine: true,
      comments: [],
    };
    setPosts((prev) => [newPost, ...prev]);
    setShowFeed(true);
    if (activeTab === "liked" || activeTab === "saved") {
      setActiveTab("all");
    }
    pushNotification(`Bạn vừa đăng bài mới ở #${topic}`);
    showToast("Đã đăng bài viết mới!");
  }

  function handleToggleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: true,
              likes: post.likes + 1,
              userLikes: (post.userLikes || 0) + 1,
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
      showToast(target.saved ? "Đã bỏ lưu bài viết" : "Đã lưu bài viết!");
    }
  }

  function handleAddComment(postId, text) {
    const newComment = {
      id: Date.now(),
      author: CURRENT_USER.name,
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
    showToast("Đã gửi bình luận!");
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
    const shareText = `${post.author} (#${post.topic}): "${post.content}"`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToast("Đã sao chép nội dung để chia sẻ!");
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

  const stats = useMemo(() => {
    return {
      totalCount: posts.length,
      mineCount: posts.filter((p) => p.isMine).length,
      likedCount: posts.reduce((sum, p) => sum + (p.userLikes || 0), 0),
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
  if (activeTab === "mine") filterParts.push("Bài của tôi");
  if (selectedTopic) filterParts.push(`#${selectedTopic}`);
  if (selectedAuthor) filterParts.push(selectedAuthor);
  if (searchQuery.trim()) filterParts.push(`"${searchQuery.trim()}"`);

  const hasActiveFilters = filterParts.length > 0;
  const activeFiltersLabel = `Đang lọc: ${filterParts.join(" · ")}`;

  return (
    <div className="app-shell">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalPosts={posts.length}
        currentUser={CURRENT_USER}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        notifications={notifications}
        onMarkAllRead={handleMarkAllRead}
      />

      <div className="layout">
        <SidebarLeft
          currentUser={CURRENT_USER}
          stats={stats}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          sortBy={sortBy}
          onSortChange={setSortBy}
          showFeed={showFeed}
          onToggleFeed={() => setShowFeed((prev) => !prev)}
        />

        <main className="main-col">
          <StoryBar
            stories={stories}
            currentUser={CURRENT_USER}
            onAddStory={handleAddStory}
            onMarkViewed={handleMarkStoryViewed}
            onReactStory={handleReactStory}
          />

          <CreatePost
            currentUser={CURRENT_USER}
            topics={TOPICS}
            onCreatePost={handleCreatePost}
          />

          {showFeed ? (
            <NewsFeed
              posts={filteredPosts}
              currentUser={CURRENT_USER}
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
          posts={posts}
          topics={TOPICS}
          selectedTopic={selectedTopic}
          onSelectTopic={handleSelectTopic}
          selectedAuthor={selectedAuthor}
          onSelectAuthor={handleSelectAuthor}
        />
      </div>

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;
