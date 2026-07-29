import React, { useMemo, useState } from "react";
import { MATCH_STATUS_LABEL, scoreText, sideName } from "../api.js";

function MatchRow({ match }) {
  const winA = match.winner && match.sideA?.id === match.winner;
  const winB = match.winner && match.sideB?.id === match.winner;
  const live = match.status === "dang_dau";
  return (
    <article className={`schedule-match ${live ? "is-live" : ""}`}>
      <div className="match-when">
        <strong>{match.time || "—"}</strong>
        <span>Sân {match.court || "—"}</span>
      </div>
      <div className="match-event">
        <strong>{match.eventName}</strong>
        <span>{match.roundName}</span>
      </div>
      <div className="match-players">
        <div className={winA ? "winner" : ""}>
          <span>{sideName(match.sideA, match.srcA)}</span>
          <b>{match.sets?.map((set) => set[0]).join("  ")}</b>
        </div>
        <div className={winB ? "winner" : ""}>
          <span>{sideName(match.sideB, match.srcB)}</span>
          <b>{match.sets?.map((set) => set[1]).join("  ")}</b>
        </div>
      </div>
      <div className="match-result">
        <span className={`match-state ${match.status}`}>
          {live && <i />}
          {MATCH_STATUS_LABEL[match.status] || match.status}
        </span>
        {match.status === "da_dau" && <strong>{scoreText(match)}</strong>}
      </div>
    </article>
  );
}

export default function Schedule({ d }) {
  const days = useMemo(() => (
    [...new Set(d.matches.filter((match) => match.day).map((match) => match.day))]
      .sort((a, b) => a - b)
  ), [d.matches]);
  const [day, setDay] = useState(days[0] || null);
  const [eventCode, setEventCode] = useState("");
  const [status, setStatus] = useState("");

  const matches = d.matches
    .filter((match) => match.day === day)
    .filter((match) => !eventCode || match.eventId === eventCode)
    .filter((match) => !status || match.status === status)
    .sort((a, b) => (a.session ?? 99) - (b.session ?? 99)
      || (a.time || "99:99").localeCompare(b.time || "99:99")
      || (a.court || 99) - (b.court || 99));

  if (!days.length) {
    return (
      <div className="page-section">
        <div className="empty-message">Lịch thi đấu đang được Ban tổ chức cập nhật.</div>
      </div>
    );
  }

  const sessions = [...new Set(matches.map((match) => match.session))]
    .sort((a, b) => (a ?? 99) - (b ?? 99));
  const dayMatch = d.matches.find((match) => match.day === day);

  return (
    <div className="page-section schedule-page">
      <header className="page-title-row">
        <div>
          <p className="section-kicker">Thời gian & sân đấu</p>
          <h2>Lịch thi đấu</h2>
          <p>Theo dõi lịch được công bố chính thức từ Ban tổ chức.</p>
        </div>
        <div className="schedule-summary">
          <strong>{matches.length}</strong>
          <span>trận phù hợp</span>
        </div>
      </header>

      <div className="date-strip" role="tablist" aria-label="Chọn ngày thi đấu">
        {days.map((item) => {
          const sample = d.matches.find((match) => match.day === item);
          return (
            <button
              type="button"
              key={item}
              className={item === day ? "active" : ""}
              onClick={() => setDay(item)}
            >
              <small>Ngày</small>
              <strong>{item}</strong>
              <span>{sample?.dayLabel || ""}</span>
            </button>
          );
        })}
      </div>

      <div className="filter-bar">
        <label>
          <span>Nội dung</span>
          <select value={eventCode} onChange={(event) => setEventCode(event.target.value)}>
            <option value="">Tất cả nội dung</option>
            {d.events.map((event) => (
              <option value={event.code} key={event.code}>{event.name} ({event.code})</option>
            ))}
          </select>
        </label>
        <label>
          <span>Trạng thái</span>
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="">Tất cả trạng thái</option>
            <option value="dang_dau">Đang trực tiếp</option>
            <option value="da_xep_lich">Sắp đấu</option>
            <option value="da_dau">Đã kết thúc</option>
          </select>
        </label>
        <p>{dayMatch?.dayLabel ? `Lịch ngày ${dayMatch.dayLabel}` : `Ngày thi đấu ${day}`}</p>
      </div>

      {sessions.map((sessionIndex) => {
        const sessionMatches = matches.filter((match) => match.session === sessionIndex);
        const session = d.tournament.sessions[sessionIndex] || {};
        return (
          <section className="session-block" key={sessionIndex ?? "none"}>
            <div className="session-heading">
              <div>
                <span>{session.name || "Chưa xác định phiên"}</span>
                <h3>{session.start && session.end ? `${session.start} — ${session.end}` : "Thời gian thi đấu"}</h3>
              </div>
              <small>{sessionMatches.length} trận</small>
            </div>
            <div className="schedule-list">
              {sessionMatches.map((match) => <MatchRow match={match} key={match.id} />)}
            </div>
          </section>
        );
      })}

      {!matches.length && (
        <div className="empty-message">Không có trận đấu phù hợp với bộ lọc hiện tại.</div>
      )}
    </div>
  );
}
