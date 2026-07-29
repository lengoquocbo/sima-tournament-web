import React, { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useParams } from "react-router-dom";
import { fetchTournament, formatDate, formatUpdated, STATUS_LABEL } from "./api.js";
import Overview from "./components/Overview.jsx";
import Schedule from "./components/Schedule.jsx";
import Brackets from "./components/Brackets.jsx";
import Standings from "./components/Standings.jsx";
import PlayerSearch from "./components/PlayerSearch.jsx";

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>;
}

export default function Tournament() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [lastRefresh, setLastRefresh] = useState(null);

  useEffect(() => {
    let active = true;
    const load = () => fetchTournament(id)
      .then((payload) => {
        if (!active) return;
        setData(payload);
        setError("");
        setLastRefresh(new Date());
      })
      .catch((reason) => active && setError(reason.message));
    load();
    const interval = setInterval(load, 30000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [id]);

  if (error && !data) {
    return (
      <div className="full-state">
        <span>!</span>
        <h1>Không thể mở giải đấu</h1>
        <p>{error}</p>
        <Link to="/">← Trở về danh sách giải</Link>
      </div>
    );
  }
  if (!data) return <div className="full-state loading-state"><span className="loader" />Đang tải thông tin giải đấu…</div>;

  const tournament = data.tournament;
  const liveMatches = data.matches.filter((match) => match.status === "dang_dau").length;

  return (
    <div className="site-shell tournament-site">
      <header className="public-header tournament-header">
        <div className="header-inner">
          <Link className="brand" to="/">
            <Mark />
            <span className="brand-copy">
              <strong>SIMA</strong>
              <small>BADMINTON · TOURNAMENT PORTAL</small>
            </span>
          </Link>
          <Link className="back-link" to="/">Tất cả giải đấu <span>↗</span></Link>
        </div>
      </header>

      <main>
        <section className="tournament-hero">
          <div className="hero-court-lines" aria-hidden="true" />
          <div className="content-width tournament-hero-inner">
            <div className="tournament-status-row">
              <span className={`status-pill inverse ${tournament.status}`}>
                {tournament.status === "dang_dien_ra" && <span className="pulse-dot" />}
                {STATUS_LABEL[tournament.status] || tournament.status}
              </span>
              {liveMatches > 0 && <span className="live-count">{liveMatches} trận trực tiếp</span>}
            </div>
            <h1>{tournament.name}</h1>
            <div className="tournament-facts">
              <span><small>Thời gian</small>{formatDate(tournament.startDate)} · {tournament.numDays} ngày</span>
              <span><small>Địa điểm</small>{tournament.location || "Đang cập nhật"}</span>
              {tournament.organizer && <span><small>Đơn vị tổ chức</small>{tournament.organizer}</span>}
            </div>
          </div>
        </section>

        <nav className="tournament-nav" aria-label="Thông tin giải đấu">
          <div className="content-width nav-scroll">
            <NavLink to="" end>Tổng quan</NavLink>
            <NavLink to="lich-thi-dau">Lịch thi đấu</NavLink>
            <NavLink to="so-do">Sơ đồ</NavLink>
            <NavLink to="ket-qua">Kết quả & xếp hạng</NavLink>
            <NavLink to="van-dong-vien">Vận động viên</NavLink>
          </div>
        </nav>

        <Routes>
          <Route index element={<Overview d={data} />} />
          <Route path="lich-thi-dau" element={<Schedule d={data} />} />
          <Route path="so-do" element={<Brackets d={data} />} />
          <Route path="ket-qua" element={<Standings d={data} />} />
          <Route path="van-dong-vien" element={<PlayerSearch d={data} />} />
        </Routes>
      </main>

      <footer className="public-footer">
        <div className="content-width tournament-footer">
          <div>
            <strong>{tournament.name}</strong>
            <p>Dữ liệu chính thức từ Ban tổ chức · Chỉ đọc</p>
          </div>
          <p>
            Cập nhật dữ liệu: {formatUpdated(data.updatedAt)}
            {lastRefresh && " · Tự làm mới mỗi 30 giây"}
          </p>
        </div>
      </footer>
    </div>
  );
}
