export const CURRENT_USER = {
  name: "Bạn",
  handle: "@sinhvien_web",
  role: "Sinh viên lớp Ứng dụng Web",
  avatarColor: "linear-gradient(135deg, #4f46e5, #2563eb)",
};

export const TOPICS = ["React", "HọcTập", "ChiaSẻ", "HỏiĐáp", "DựÁn"];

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

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    handle: "@minhanh",
    avatarColor: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    time: "08:30",
    topic: "React",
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
    content: "Cùng xây dựng Letters Social Mini! Mọi người thử đăng bài mới, thả tim và bình luận bên dưới nhé.",
    imageUrl: "",
    likes: 3,
    liked: false,
    saved: false,
    isMine: false,
    comments: [],
  },
];
