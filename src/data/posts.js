export const CURRENT_USER = {
  name: "Bạn",
  handle: "sinhvien_web",
  role: "Sinh viên lớp Ứng dụng Web",
  avatarColor: "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
  avatarUrl: "",
};

export const AVATAR_COLORS = [
  "linear-gradient(45deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
  "linear-gradient(135deg, #0095f6, #4f46e5)",
  "linear-gradient(135deg, #8b5cf6, #ec4899)",
  "linear-gradient(135deg, #10b981, #0ea5e9)",
  "linear-gradient(135deg, #f59e0b, #ef4444)",
  "linear-gradient(135deg, #1e293b, #475569)",
];

export const TOPICS = ["React", "HọcTập", "ChiaSẻ", "HỏiĐáp", "DựÁn"];

export const FEELINGS = [
  { emoji: "🚀", label: "Hào hứng" },
  { emoji: "💻", label: "Đang code" },
  { emoji: "😊", label: "Vui vẻ" },
  { emoji: "☕", label: "Thư giãn" },
  { emoji: "🔥", label: "Quyết tâm" },
];

export const STORY_THEMES = [
  "linear-gradient(135deg, #833ab4 0%, #fd1d1d 50%, #fcb045 100%)",
  "linear-gradient(135deg, #f09433 0%, #dc2743 50%, #bc1888 100%)",
  "linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)",
  "linear-gradient(135deg, #10b981 0%, #0284c7 100%)",
  "linear-gradient(135deg, #111827 0%, #374151 100%)",
];

export const POST_CARD_THEMES = [
  "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
  "linear-gradient(135deg, #30cfd0 0%, #330867 100%)",
];

export const TOPIC_COLORS = {
  React: { color: "#0095f6", bg: "rgba(0, 149, 246, 0.1)" },
  "HọcTập": { color: "#833ab4", bg: "rgba(131, 58, 180, 0.1)" },
  "ChiaSẻ": { color: "#059669", bg: "rgba(16, 185, 129, 0.1)" },
  "HỏiĐáp": { color: "#e6683c", bg: "rgba(230, 104, 60, 0.12)" },
  "DựÁn": { color: "#dc2743", bg: "rgba(220, 39, 67, 0.1)" },
};

export function getTopicStyle(topic) {
  return (
    TOPIC_COLORS[topic] || {
      color: "#0095f6",
      bg: "rgba(0, 149, 246, 0.1)",
    }
  );
}

export function getInitials(name) {
  if (!name) return "?";
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function compressImageFile(file, maxSize = 1080, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Không đọc được tệp ảnh"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        try {
          resolve(canvas.toDataURL("image/jpeg", quality));
        } catch {
          resolve(reader.result);
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export const INITIAL_STORIES = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    handle: "minhanh",
    avatarColor: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    time: "15 phút",
    bg: STORY_THEMES[0],
    emoji: "⚛️",
    text: "Vừa hoàn thành bài tập React Component đầu tiên! Code chạy mượt quá mọi người ơi.",
    viewed: false,
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    handle: "quocbao",
    avatarColor: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    time: "42 phút",
    bg: STORY_THEMES[1],
    emoji: "🎨",
    text: "Đang thử chế độ Dark Mode trên Letters Social Mini, nhìn giống IG thật sự!",
    viewed: false,
  },
  {
    id: 3,
    author: "Phạm Thu Hà",
    handle: "thuha",
    avatarColor: "linear-gradient(135deg, #f59e0b, #ea580c)",
    time: "1 giờ",
    bg: STORY_THEMES[2],
    emoji: "☕",
    text: "Cà phê sáng + học useEffect setup & cleanup cùng lớp Ứng dụng Web.",
    viewed: false,
  },
  {
    id: 4,
    author: "Lê Hoài Nam",
    handle: "hoainam",
    avatarColor: "linear-gradient(135deg, #10b981, #0d9488)",
    time: "2 giờ",
    bg: STORY_THEMES[3],
    emoji: "🚀",
    text: "Ai có mẹo CSS Grid responsive hay chia sẻ lên bảng tin nhé!",
    viewed: false,
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    handle: "giahuy",
    avatarColor: "linear-gradient(135deg, #ec4899, #f43f5e)",
    time: "3 giờ",
    bg: STORY_THEMES[4],
    emoji: "🔥",
    text: "Bấm đúp vào ảnh bài viết để thả tim nhanh giống Instagram nhé!",
    viewed: false,
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 1,
    text: "quocbao đã bình luận trong bài viết của minhanh",
    time: "10 phút trước",
    unread: true,
  },
  {
    id: 2,
    text: "thuha đã đăng một câu hỏi mới ở #HỏiĐáp",
    time: "25 phút trước",
    unread: true,
  },
  {
    id: 3,
    text: "giahuy đã chia sẻ bài mới ở #DựÁn",
    time: "1 giờ trước",
    unread: true,
  },
];

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    handle: "minhanh",
    avatarColor: "linear-gradient(135deg, #0ea5e9, #2563eb)",
    cardBg: POST_CARD_THEMES[0],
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
    handle: "quocbao",
    avatarColor: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    cardBg: POST_CARD_THEMES[1],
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
    handle: "hoainam",
    avatarColor: "linear-gradient(135deg, #10b981, #0d9488)",
    cardBg: POST_CARD_THEMES[2],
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
    handle: "thuha",
    avatarColor: "linear-gradient(135deg, #f59e0b, #ea580c)",
    cardBg: POST_CARD_THEMES[3],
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
    handle: "giahuy",
    avatarColor: "linear-gradient(135deg, #ec4899, #f43f5e)",
    cardBg: POST_CARD_THEMES[4],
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
