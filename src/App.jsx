import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import SidebarLeft from "./components/SidebarLeft";
import CreatePost from "./components/CreatePost";
import NewsFeed from "./components/NewsFeed";
import SidebarRight from "./components/SidebarRight";
import Footer from "./components/Footer";
import { CURRENT_USER, TOPICS, initialPosts } from "./data/posts";

const STORAGE_KEY = "letters_social_posts_v1";
const THEME_KEY = "letters_social_theme_v1";

function loadInitialPosts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialPosts;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialPosts;
  } catch {
    return initialPosts;
  }
}

function loadInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

function App() {
  const [posts, setPosts] = useState(loadInitialPosts);
  const [theme, setTheme] = useState(loadInitialTheme);
  const [showFeed, setShowFeed] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedAuthor, setSelectedAuthor] = useState(null);
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    } catch {
      // Ignore storage quota errors
    }
  }, [posts]);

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

  function handleToggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  function handleCreatePost({ content, topic, imageUrl }) {
    const newPost = {
      id: Date.now(),
      author: CURRENT_USER.name,
      handle: CURRENT_USER.handle,
      avatarColor: CURRENT_USER.avatarColor,
      time: "Vừa xong",
      topic,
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
  }

  function handleToggleLike(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? Math.max(0, post.likes - 1) : post.likes + 1,
            }
          : post
      )
    );
  }

  function handleToggleSave(id) {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id ? { ...post, saved: !post.saved } : post
      )
    );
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
  }

  function handleDeletePost(id) {
    setPosts((prev) => prev.filter((post) => post.id !== id));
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
              onDeletePost={handleDeletePost}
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

      <Footer />
    </div>
  );
}

export default App;
