import React from "react";
import { Link } from "react-router-dom";
import { MATCH_STATUS_LABEL, scoreText, sideName } from "../api.js";

function MatchSpotlight({ match }) {
  const live = match.status === "dang_dau";
  return (
    <article className={`spotlight-match ${live ? "is-live" : ""}`}>
      <div className="spotlight-meta">
        <span>{match.eventName}</span>
        <span>{match.roundName}</span>
        <span className={`match-state ${match.status}`}>
          {live && <i />}
          {MATCH_STATUS_LABEL[match.status] || "Sắp đấu"}
        </span>
      </div>
      <div className="spotlight-side">
        <strong>{sideName(match.sideA, match.srcA)}</strong>
        <span>{match.sets?.map((set) => set[0]).join("  ") || "—"}</span>
      </div>
      <div className="spotlight-side">
        <strong>{sideName(match.sideB, match.srcB)}</strong>
        <span>{match.sets?.map((set) => set[1]).join("  ") || "—"}</span>
      </div>
      <footer>
        <span>{match.day ? `Ngày ${match.day}` : "Chưa xếp ngày"} · {match.time || "—"}</span>
        <span>Sân {match.court || "—"}</span>
        {match.status === "da_dau" && <b>{scoreText(match)}</b>}
      </footer>
    </article>
  );
}

export default function Overview({ d }) {
  const matches = d.matches || [];
  const liveMatches = matches.filter((match) => match.status === "dang_dau");
  const scheduled = matches
    .filter((match) => match.status === "da_xep_lich")
    .sort((a, b) => (a.day || 99) - (b.day || 99)
      || (a.time || "99:99").localeCompare(b.time || "99:99"));
  const focusMatches = liveMatches.length ? liveMatches.slice(0, 4) : scheduled.slice(0, 4);
  const completed = matches.filter((match) => match.status === "da_dau").length;
  const clubs = new Set(d.players.map((player) => player.club).filter(Boolean));

  return (
    <div className="page-section overview-page">
      <section className="overview-intro">
        <div>
          <p className="section-kicker">
            {liveMatches.length ? "Đang thi đấu" : "Lịch gần nhất"}
          </p>
          <h2>{liveMatches.length ? "Trận đấu trực tiếp" : "Sắp diễn ra"}</h2>
        </div>
        <Link to="lich-thi-dau" className="text-link">Xem toàn bộ lịch <span>→</span></Link>
      </section>

      {focusMatches.length ? (
        <div className="spotlight-grid">
          {focusMatches.map((match) => <MatchSpotlight match={match} key={match.id} />)}
        </div>
      ) : (
        <div className="empty-message">Lịch thi đấu đang được Ban tổ chức cập nhật.</div>
      )}

      <section className="facts-band" aria-label="Số liệu giải đấu">
        <div><strong>{d.players.length}</strong><span>Vận động viên</span></div>
        <div><strong>{d.events.length}</strong><span>Nội dung</span></div>
        <div><strong>{matches.length}</strong><span>Trận đấu</span></div>
        <div><strong>{clubs.size}</strong><span>Đơn vị / CLB</span></div>
        <div><strong>{completed}</strong><span>Trận hoàn tất</span></div>
      </section>

      <section className="event-program">
        <div className="overview-intro">
          <div>
            <p className="section-kicker">Chương trình thi đấu</p>
            <h2>Các nội dung</h2>
          </div>
        </div>
        <div className="event-lines">
          {d.events.map((event, index) => {
            const eventMatches = matches.filter((match) => match.eventId === event.code);
            const done = eventMatches.filter((match) => match.status === "da_dau").length;
            const progress = eventMatches.length ? Math.round((done / eventMatches.length) * 100) : 0;
            return (
              <div className="event-line" key={event.code}>
                <span className="event-number">{String(index + 1).padStart(2, "0")}</span>
                <div className="event-name">
                  <h3>{event.name}</h3>
                  <p>{event.code} · {formatLabel(event.format)}</p>
                </div>
                <div className="event-progress">
                  <span><i style={{ width: `${progress}%` }} /></span>
                  <small>{done}/{eventMatches.length} trận</small>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function formatLabel(format) {
  return {
    knockout: "Loại trực tiếp",
    round_robin: "Vòng tròn tính điểm",
    group_ko: "Chia bảng · Loại trực tiếp",
  }[format] || format;
}
