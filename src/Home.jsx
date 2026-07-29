import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { fetchIndex, formatDate, STATUS_LABEL } from "./api.js";
import FounderSection from "./components/home/FounderSection.jsx";
import AchievementsSection from "./components/home/AchievementsSection.jsx";
import CoachingSection from "./components/home/CoachingSection.jsx";

function Mark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

const HERO_SLIDES = [
  {
    src: "/images/hero-smash.webp",
    alt: "Vận động viên cầu lông thực hiện cú đập cầu trên không",
    caption: "Tốc độ",
  },
  {
    src: "/images/hero-doubles.webp",
    alt: "Cặp vận động viên đôi phối hợp thi đấu trên sân cầu lông",
    caption: "Đồng đội",
  },
  {
    src: "/images/hero-womens.webp",
    alt: "Vận động viên nữ thực hiện pha trả cầu",
    caption: "Bản lĩnh",
  },
];

function HeroSlider() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduceMotion) return undefined;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-slides" aria-live="polite">
        {HERO_SLIDES.map((slide, index) => (
          <figure
            className={index === active ? "active" : ""}
            aria-hidden={index !== active}
            key={slide.src}
          >
            <img src={slide.src} alt={index === active ? slide.alt : ""} />
            <figcaption><span>{String(index + 1).padStart(2, "0")}</span>{slide.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="hero-slider-controls">
        <span>{String(active + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}</span>
        <div>
          {HERO_SLIDES.map((slide, index) => (
            <button
              type="button"
              className={index === active ? "active" : ""}
              onClick={() => setActive(index)}
              aria-label={`Xem ảnh ${index + 1}: ${slide.caption}`}
              aria-current={index === active ? "true" : undefined}
              key={slide.src}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [list, setList] = useState(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetchIndex().then(setList).catch((reason) => setError(reason.message));
  }, []);

  const tournaments = useMemo(() => {
    const order = { dang_dien_ra: 0, sap_dien_ra: 1, da_ket_thuc: 2 };
    return (list || [])
      .filter((item) => (
        `${item.name} ${item.location}`.toLowerCase().includes(query.toLowerCase())
      ))
      .sort((a, b) => (
        (order[a.status] ?? 9) - (order[b.status] ?? 9)
        || (b.startDate || "").localeCompare(a.startDate || "")
      ));
  }, [list, query]);

  const liveCount = (list || []).filter((item) => item.status === "dang_dien_ra").length;
  const liveTournament = (list || [])
    .filter((item) => item.status === "dang_dien_ra")
    .sort((a, b) => (b.startDate || "").localeCompare(a.startDate || ""))[0];
  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  return (
    <div className="site-shell">
      <header className="public-header">
        <div className="header-inner">
          <Link className="brand" to="/" aria-label="Trang chủ">
            <Mark />
            <span className="brand-copy">
              <strong>SIMA</strong>
              <small>BADMINTON · TOURNAMENT PORTAL</small>
            </span>
          </Link>
          <nav className="home-header-nav" aria-label="Điều hướng trang chủ">
            <button type="button" onClick={() => scrollToSection("cac-giai-dau")}>
              Các giải đấu
            </button>
            <button type="button" onClick={() => scrollToSection("about-founder")}>
              Thông Tin Về Người Xây Dựng Cổng Thông Tin
            </button>
            <button type="button" onClick={() => scrollToSection("coaching")}>
              Lớp Học Cầu Lông (Nếu quan tâm)
            </button>
          </nav>
          <div className="header-meta" aria-label="Thông tin cổng dữ liệu">
            <span className="readonly-badge">Dữ liệu công khai · Chỉ đọc</span>
          </div>
        </div>
      </header>

      <main>
        <section className="home-hero">
          <div className="hero-court-lines" aria-hidden="true" />
          <div className="content-width home-hero-inner">
            <div className="hero-content">
              <p className="eyebrow">
                {liveTournament ? "Giải đấu đang diễn ra" : "Thông tin thi đấu chính thức"}
              </p>
              <h1>
                {liveTournament
                  ? liveTournament.name
                  : <>Theo dõi trọn vẹn<br />từng đường cầu.</>}
              </h1>
              <p className="hero-copy">
                {liveTournament
                  ? `${liveTournament.location || "Địa điểm đang cập nhật"} · Lịch, tỷ số và kết quả được cập nhật trực tiếp từ Ban tổ chức.`
                  : "Lịch thi đấu, sơ đồ, tỷ số và bảng xếp hạng được đồng bộ trực tiếp từ Ban tổ chức."}
              </p>
              <div className="hero-actions">
                {liveTournament && (
                  <Link className="hero-primary-link" to={`/giai/${liveTournament.id}`}>
                    Theo dõi giải <ArrowIcon />
                  </Link>
                )}
                <div className="hero-pulse">
                  <span className={liveCount ? "pulse-dot" : "pulse-dot idle"} />
                  {liveCount
                    ? `${liveCount} giải đang diễn ra`
                    : "Sẵn sàng cập nhật thông tin mới nhất"}
                </div>
              </div>
            </div>
            <HeroSlider />
          </div>
        </section>

        <section className="content-width tournament-section" id="cac-giai-dau">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">Danh sách công bố</p>
              <h2>Các giải đấu</h2>
            </div>
            <label className="search-box compact">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-4-4" />
              </svg>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tìm giải đấu hoặc địa điểm"
                aria-label="Tìm giải đấu"
              />
            </label>
          </div>

          {error && (
            <div className="state-panel error-state">
              <span className="state-icon">!</span>
              <div>
                <strong>Chưa có dữ liệu để hiển thị</strong>
                <p>{error} Vui lòng đồng bộ dữ liệu từ ứng dụng quản lý giải đấu.</p>
              </div>
            </div>
          )}
          {!list && !error && <div className="state-panel skeleton">Đang tải dữ liệu giải đấu…</div>}

          <div className="tournament-list">
            {tournaments.map((tournament) => (
              <Link
                to={`/giai/${tournament.id}`}
                className="tournament-row"
                key={tournament.id}
              >
                <div className="tournament-date">
                  <span>{tournament.startDate ? formatDate(tournament.startDate, { year: undefined }) : "—"}</span>
                  <small>{tournament.startDate?.slice(0, 4) || "Sắp tới"}</small>
                </div>
                <div className="tournament-main">
                  <div className={`status-pill ${tournament.status}`}>
                    {tournament.status === "dang_dien_ra" && <span className="pulse-dot" />}
                    {STATUS_LABEL[tournament.status] || tournament.status}
                  </div>
                  <h3>{tournament.name}</h3>
                  <p>{tournament.location || "Địa điểm đang cập nhật"}</p>
                </div>
                <span className="row-arrow"><ArrowIcon /></span>
              </Link>
            ))}
          </div>

          {list && !tournaments.length && (
            <div className="state-panel">
              {query ? "Không tìm thấy giải đấu phù hợp." : "Chưa có giải đấu nào được công bố."}
            </div>
          )}
        </section>

        <FounderSection />
        <AchievementsSection />
        <CoachingSection />
      </main>

      <footer className="public-footer">
        <div className="content-width footer-inner">
          <div className="brand footer-brand">
            <Mark />
            <span className="brand-copy">
              <strong>SIMA</strong>
              <small>BADMINTON · TOURNAMENT PORTAL</small>
            </span>
          </div>
          <p>Cổng thông tin thi đấu công khai · Không thương mại · Dữ liệu chỉ đọc</p>
        </div>
      </footer>
    </div>
  );
}
