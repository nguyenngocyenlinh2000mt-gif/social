export const CURRENT_USER = {
  name: "Bạn",
  handle: "@sinhvien_web",
  role: "Sinh viên lớp Ứng dụng Web",
  avatarColor: "linear-gradient(135deg, #4f46e5, #2563eb)",
};

export const TOPICS = ["React", "HọcTập", "ChiaSẻ", "HỏiĐáp", "DựÁn"];

export const FEELINGS = [
  { emoji: "🚀", label: "Hào hứng" },
  { emoji: "💻", label: "Đang code" },
  { emoji: "😊", label: "Vui vẻ" },
  { emoji: "☕", label: "Thư giãn" },
  { emoji: "🔥", label: "Quyết tâm" },
];

export const STORY_THEMES = [
  "linear-gradient(135deg, #4f46e5 0%, #0ea5e9 100%)",
  "linear-gradient(135deg, #ec4899 0%, #f59e0b 100%)",
  "linear-gradient(135deg, #10b981 0%, #0284c7 100%)",
  "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)",
  "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
];

export const TOPIC_COLORS = {
  React: { color: "#0284c7", bg: "rgba(14, 165, 233, 0.12)" },
  "HọcTập": { color: "#7c3aed", bg: "rgba(139, 92, 246, 0.12)" },
  "ChiaSẻ": { color: "#059669", bg: "rgba(16, 185, 129, 0.12)" },
  "HỏiĐáp": { color: "#d97706", bg: "rgba(245, 158, 11, 0.14)" },
  "DựÁn": { color: "#db2777", bg: "rgba(236, 72, 153, 0.12)" },
};

export function getTopicStyle(topic) {
  return (
    TOPIC_COLORS[topic] || {
      color: "#4f46e5",
      bg: "rgba(79, 70, 229, 0.12)",
    }
  );
}

export function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const INITIAL_STORIES = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    handle: "@minhanh",
    avatarColor: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    time: "15 phút trước",
    bg: STORY_THEMES[0],
    emoji: "⚛️",
    text: "Vừa hoàn thành bài tập React Component đầu tiên! Code chạy mượt quá mọi người ơi.",
    viewed: false,
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    handle: "@quocbao",
    avatarColor: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    time: "42 phút trước",
    bg: STORY_THEMES[3],
    emoji: "🎨",
    text: "Đang thử chế độ Dark Mode trên Letters Social Mini, nhìn dịu mắt thật sự!",
    viewed: false,
  },
  {
    id: 3,
    author: "Phạm Thu Hà",
    handle: "@thuha",
    avatarColor: "linear-gradient(135deg, #f59e0b, #ea580c)",
    time: "1 giờ trước",
    bg: STORY_THEMES[1],
    emoji: "☕",
    text: "Cà phê sáng + học useEffect setup & cleanup cùng lớp Ứng dụng Web.",
    viewed: false,
  },
  {
    id: 4,
    author: "Lê Hoài Nam",
    handle: "@hoainam",
    avatarColor: "linear-gradient(135deg, #10b981, #0d9488)",
    time: "2 giờ trước",
    bg: STORY_THEMES[2],
    emoji: "🚀",
    text: "Ai có mẹo CSS Grid responsive hay chia sẻ lên bảng tin nhé!",
    viewed: false,
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    text: "Trần Quốc Bảo đã bình luận trong bài viết của Nguyễn Minh Anh",
    time: "10 phút trước",
    unread: true,
  },
  {
    id: 2,
    text: "Phạm Thu Hà đã chia sẻ một câu hỏi mới ở #HỏiĐáp",
    time: "25 phút trước",
    unread: true,
  },
  {
    id: 3,
    text: "Võ Gia Huy đã đăng bài mới ở #DựÁn",
    time: "1 giờ trước",
    unread: true,
  },
];

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    handle: "@minhanh",
    avatarColor: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    time: "08:30",
    topic: "React",
    feeling: { emoji: "🚀", label: "Hào hứng" },
    content: "Hôm nay bắt đầu học React! Cảm giác tách giao diện thành từng phần nhỏ rất trực quan.",
    imageUrl: "",
    likes: 4,
    liked: false,
    saved: false,
    isMine: false,
    comments: [
      {
        id: 101,
        author: "Trần Quốc Bảo",
        time: "08:42",
        text: "Cố lên nha, học JSX với component xong là thấy mượt liền!",
      },
    ],
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    handle: "@quocbao",
    avatarColor: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    time: "09:15",
    topic: "HọcTập",
    feeling: { emoji: "💻", label: "Đang code" },
    content: "Mình vừa tạo Component đầu tiên. Viết xong Header và PostCard thấy code gọn hơn hẳn.",
    imageUrl: "",
    likes: 7,
    liked: false,
    saved: false,
    isMine: false,
    comments: [
      {
        id: 201,
        author: "Phạm Thu Hà",
        time: "09:24",
        text: "Chia component nhỏ vậy sau bảo trì dễ lắm luôn.",
      },
      {
        id: 202,
        author: "Lê Hoài Nam",
        time: "09:30",
        text: "Nhớ đặt key cho danh sách khi map nha bạn!",
      },
    ],
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    handle: "@hoainam",
    avatarColor: "linear-gradient(135deg, #10b981, #0d9488)",
    time: "10:00",
    topic: "ChiaSẻ",
    feeling: null,
    content: "Props giúp tái sử dụng giao diện. Một PostCard dùng chung cho cả bảng tin mà vẫn truyền dữ liệu riêng từng bài.",
    imageUrl: "",
    likes: 2,
    liked: false,
    saved: false,
    isMine: false,
    comments: [],
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    handle: "@thuha",
    avatarColor: "linear-gradient(135deg, #f59e0b, #ea580c)",
    time: "11:20",
    topic: "HỏiĐáp",
    feeling: { emoji: "☕", label: "Thư giãn" },
    content: "State thay đổi, giao diện cập nhật. Mọi người thường dùng localStorage để lưu bài viết tạm ở frontend đúng không?",
    imageUrl: "",
    likes: 9,
    liked: false,
    saved: true,
    isMine: false,
    comments: [
      {
        id: 401,
        author: "Võ Gia Huy",
        time: "11:35",
        text: "Đúng rồi Hà, demo mini thì lưu localStorage để F5 không mất dữ liệu.",
      },
    ],
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    handle: "@giahuy",
    avatarColor: "linear-gradient(135deg, #ec4899, #f43f5e)",
    time: "13:45",
    topic: "DựÁn",
    feeling: { emoji: "🔥", label: "Quyết tâm" },
    content: "Cùng xây dựng Letters Social Mini! Mọi người thử đăng bài mới, thả tim và bình luận bên dưới nhé.",
    imageUrl: "",
    likes: 3,
    liked: false,
    saved: false,
    isMine: false,
    comments: [],
  },
];
