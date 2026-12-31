import { AVATAR_COLORS, POST_CARD_THEMES } from "../data/posts";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export async function getPosts(signal) {
  const response = await fetch(API_URL + "?_limit=5", { signal });
  if (!response.ok) throw new Error("Không tải được bài viết");
  const data = await response.json();
  // Ánh xạ dữ liệu API về đúng cấu trúc PostCard cũ.
  return data.map((item, idx) => ({
    id: `api-${item.id}`,
    author: `Thành viên ${item.userId}`,
    handle: `thanhvien_${item.userId}`,
    avatarColor: AVATAR_COLORS[idx % AVATAR_COLORS.length],
    cardBg: POST_CARD_THEMES[idx % POST_CARD_THEMES.length],
    time: "Từ API",
    topic: "Công nghệ",
    feeling: null,
    content: item.body,
    imageUrl: "",
    attachments: [],
    likes: 0,
    liked: false,
    disliked: false,
    saved: false,
    isMine: false,
    comments: [],
  }));
}

export async function sendPost(post) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.topic,
      body: post.content,
      userId: 1,
    }),
  });
  if (!response.ok) throw new Error("Gửi bài viết thất bại");
  return response.json();
}
