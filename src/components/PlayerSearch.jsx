import React, { useMemo, useState } from "react";
import { scoreText, sideName } from "../api.js";

export default function PlayerSearch({ d }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("vi");
    if (!normalized) return d.players.slice(0, 40);
    return d.players.filter((player) => (
      `${player.name} ${player.club || ""}`.toLocaleLowerCase("vi").includes(normalized)
    )).slice(0, 80);
  }, [d.players, query]);

  const player = d.players.find((item) => item.id === selectedId);
  const teamIds = player
    ? (d.teams || [])
      .filter((team) => team.playerIds?.includes(player.id))
      .map((team) => team.id)
    : [];
  const matches = player
    ? d.matches.filter((match) => (
      [match.sideA?.id, match.sideB?.id].includes(player.id)
      || teamIds.includes(match.sideA?.id)
      || teamIds.includes(match.sideB?.id)
      || (match.subMatches || []).some((rubber) => (
        rubber.playersA?.includes(player.id) || rubber.playersB?.includes(player.id)
      ))
    )).sort((a, b) => (
      (a.day || 99) - (b.day || 99)
      || (a.time || "99:99").localeCompare(b.time || "99:99")
    ))
    : [];

  const clubs = new Set(d.players.map((item) => item.club).filter(Boolean));

  return (
    <div className="page-section players-page">
      <header className="page-title-row">
        <div>
          <p className="section-kicker">Danh sách công bố</p>
          <h2>Vận động viên & đơn vị</h2>
          <p>Tra cứu lịch thi đấu cá nhân theo tên vận động viên hoặc CLB.</p>
        </div>
        <div className="player-totals">
          <span><strong>{d.players.length}</strong> vận động viên</span>
          <span><strong>{clubs.size}</strong> đơn vị / CLB</span>
        </div>
      </header>

      <label className="search-box player-search">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setSelectedId("");
          }}
          placeholder="Nhập tên vận động viên hoặc đơn vị / CLB"
          aria-label="Tìm vận động viên"
        />
      </label>

      <div className={`player-browser ${player ? "has-profile" : ""}`}>
        <div className="player-results">
          <div className="player-list-heading">
            <span>Kết quả</span><small>{filtered.length} vận động viên</small>
          </div>
          {filtered.map((item) => (
            <button
              type="button"
              key={item.id}
              className={item.id === selectedId ? "active" : ""}
              onClick={() => setSelectedId(item.id)}
            >
              <span className="avatar">{initials(item.name)}</span>
              <span><strong>{item.name}</strong><small>{item.club || "Chưa ghi đơn vị"}</small></span>
              <i>›</i>
            </button>
          ))}
          {!filtered.length && <div className="empty-inline">Không tìm thấy vận động viên phù hợp.</div>}
        </div>

        {player ? (
          <article className="player-profile">
            <header>
              <span className="avatar large">{initials(player.name)}</span>
              <div><p>Hồ sơ vận động viên</p><h3>{player.name}</h3><span>{player.club || "Chưa ghi đơn vị"}</span></div>
            </header>
            <div className="profile-events">
              <small>Nội dung tham dự</small>
              <div>{(player.events || []).map((code) => {
                const event = d.events.find((item) => item.code === code);
                return <span key={code}>{event?.name || code} <b>{code}</b></span>;
              })}</div>
            </div>
            <section className="player-schedule">
              <div className="player-list-heading"><span>Lịch & kết quả</span><small>{matches.length} trận</small></div>
              {matches.map((match) => (
                <div className="player-match" key={match.id}>
                  <div><strong>{match.day ? `Ngày ${match.day} · ${match.time}` : "Chưa xếp lịch"}</strong><span>Sân {match.court || "—"}</span></div>
                  <div><small>{match.eventName} · {match.roundName}</small><span>{sideName(match.sideA, match.srcA)} <i>vs</i> {sideName(match.sideB, match.srcB)}</span></div>
                  <b>{scoreText(match) || "—"}</b>
                </div>
              ))}
              {!matches.length && <div className="empty-inline">Chưa có lịch thi đấu được công bố cho vận động viên này.</div>}
            </section>
          </article>
        ) : (
          <div className="profile-placeholder">
            <span>⌕</span>
            <strong>Chọn một vận động viên</strong>
            <p>Thông tin nội dung tham dự, lịch và kết quả sẽ hiển thị tại đây.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function initials(name = "") {
  return name.split(/\s+/).filter(Boolean).slice(-2).map((part) => part[0]).join("").toUpperCase();
}
