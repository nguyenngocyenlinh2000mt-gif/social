import { Link } from "react-router-dom";

const SKILLS = [
  "HTML5 & CSS3",
  "JavaScript (ES6+)",
  "React 19",
  "Vite",
  "Component & Props",
  "State & Form",
  "Conditional Rendering",
  "useEffect & REST API",
  "Mapbox GL & Leaflet",
  "React Router & SPA",
];

const MILESTONES = [
  {
    phase: "Buổi 1 – 6",
    title: "Nền tảng React & Giao diện",
    desc: "Xây dựng Component, Props, State, Form đăng bài, thả tim, bình luận, Stories và Dark/Light Mode.",
  },
  {
    phase: "Buổi 7 – 8",
    title: "Lọc dữ liệu & REST API",
    desc: "Áp dụng Conditional Rendering lọc theo chủ đề/đã thích và kết nối GET/POST REST API bằng fetch + useEffect.",
  },
  {
    phase: "Buổi 9",
    title: "Bản đồ Mapbox GL & Định vị",
    desc: "Tích hợp Mapbox GL, Geocoder tìm kiếm địa điểm, lấy tọa độ và đính kèm vị trí vào bài viết/tin.",
  },
  {
    phase: "Buổi 10",
    title: "React Router & SPA (v5.0)",
    desc: "Chuyển đổi sang Single Page Application với 5 tuyến URL chuẩn, giữ State ở App và điều hướng mượt không tải lại trang.",
  },
];

export default function AboutPage() {
  return (
    <section
      className="about-page"
      aria-label="Giới thiệu và trang cá nhân nhà phát triển"
    >
      <article className="card about-app-card">
        <h2>Giới thiệu</h2>
        <p>
          <strong>Letters Social Mini</strong> là dự án thực hành môn Ứng dụng Web
          bằng React (phiên bản 5.0 – React Router &amp; SPA).
        </p>
        <p>
          Đã học: Component, Props, State, Form, Conditional Rendering, useEffect,
          REST API, Mapbox và React Router.
        </p>
      </article>

      <article className="card dev-profile-card">
        <div className="dev-profile-cover">
          <span className="dev-badge">Nhà phát triển · Developer Profile</span>
        </div>

        <div className="dev-profile-body">
          <div className="dev-header-row">
            <div className="dev-avatar" aria-hidden="true">
              YL
            </div>
            <div className="dev-identity">
              <h3>Nguyễn Ngọc Yến Linh</h3>
              <p className="dev-handle">@nguyenngocyenlinh2000mt-gif</p>
              <p className="dev-role">
                Sinh viên Lập trình Web · Tác giả Letters Social Mini 5.0
              </p>
            </div>
          </div>

          <p className="dev-bio">
            Xin chào! Mình là sinh viên môn Ứng dụng Web, yêu thích thiết kế giao diện
            hiện đại và xây dựng ứng dụng web tương tác mượt mà với React. Dự án{" "}
            <strong>Letters Social Mini</strong> được phát triển từng bước qua các buổi
            thực hành để rèn luyện tư duy chia component, quản lý trạng thái, gọi API,
            tích hợp bản đồ và điều hướng SPA.
          </p>

          <div className="dev-info-grid">
            <div className="dev-info-item">
              <span className="dev-info-label">Chuyên ngành</span>
              <strong>Lập trình Web / Công nghệ thông tin</strong>
            </div>
            <div className="dev-info-item">
              <span className="dev-info-label">Môn học</span>
              <strong>Ứng dụng Web (React SPA)</strong>
            </div>
            <div className="dev-info-item">
              <span className="dev-info-label">Dự án tiêu biểu</span>
              <strong>Letters Social Mini 5.0</strong>
            </div>
            <div className="dev-info-item">
              <span className="dev-info-label">Mã nguồn GitHub</span>
              <a
                href="https://github.com/nguyenngocyenlinh2000mt-gif/social"
                target="_blank"
                rel="noreferrer"
                className="dev-link"
              >
                github.com/nguyenngocyenlinh2000mt-gif/social
              </a>
            </div>
          </div>

          <div className="dev-section">
            <h4>Kỹ năng &amp; Công nghệ</h4>
            <div className="dev-skill-tags">
              {SKILLS.map((skill) => (
                <span key={skill} className="dev-skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="dev-section">
            <h4>Hành trình phát triển dự án</h4>
            <div className="dev-timeline">
              {MILESTONES.map((item) => (
                <div key={item.phase} className="dev-timeline-item">
                  <span className="dev-phase-pill">{item.phase}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dev-actions">
            <Link to="/" className="btn-primary router-btn-link">
              Về bảng tin
            </Link>
            <Link to="/create" className="btn-secondary router-btn-link">
              Thử đăng bài
            </Link>
            <Link to="/map" className="btn-secondary router-btn-link">
              Mở bản đồ
            </Link>
          </div>
        </div>
      </article>
    </section>
  );
}
