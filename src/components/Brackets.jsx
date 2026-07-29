import React, { useState } from "react";
import { shortMatchId, sideName } from "../api.js";

function BracketMatch({ match }) {
  const winA = match.winner && match.sideA?.id === match.winner;
  const winB = match.winner && match.sideB?.id === match.winner;
  return (
    <div className="bracket-match-wrap">
      <article className="bracket-match">
        <header>
          <span>{shortMatchId(match.id)}</span>
          <span>{match.day ? `N${match.day} · ${match.time || "—"} · Sân ${match.court || "—"}` : "Chưa xếp lịch"}</span>
        </header>
        <div className={winA ? "winner" : ""}>
          <span>{sideName(match.sideA, match.srcA)}</span>
          <b>{match.sets?.map((set) => set[0]).join("  ")}</b>
        </div>
        <div className={winB ? "winner" : ""}>
          <span>{sideName(match.sideB, match.srcB)}</span>
          <b>{match.sets?.map((set) => set[1]).join("  ")}</b>
        </div>
      </article>
    </div>
  );
}

function StandingTable({ title, rows, matches }) {
  return (
    <section className="group-panel">
      <div className="group-title"><h3>{title}</h3><span>{matches.length} trận</span></div>
      <div className="responsive-table">
        <table>
          <thead>
            <tr><th>Hạng</th><th>VĐV / Đội</th><th>Trận</th><th>Thắng</th><th>Thua</th><th>Điểm</th></tr>
          </thead>
          <tbody>
            {rows.length ? rows.map((row) => (
              <tr key={row.id}>
                <td><span className={`rank-number rank-${row.rank}`}>{row.rank}</span></td>
                <td><strong>{row.display?.name}</strong><small>{row.display?.club || ""}</small></td>
                <td>{row.played}</td><td>{row.won}</td><td>{row.lost}</td><td><b>{row.points}</b></td>
              </tr>
            )) : (
              <tr><td colSpan="6" className="muted-cell">Chưa có kết quả xếp hạng.</td></tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="group-match-list">
        {matches.map((match) => (
          <div key={match.id}>
            <span>{shortMatchId(match.id)}</span>
            <strong>{sideName(match.sideA, match.srcA)}</strong>
            <i>—</i>
            <strong>{sideName(match.sideB, match.srcB)}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Brackets({ d }) {
  const events = d.events.filter((event) => (
    d.matches.some((match) => match.eventId === event.code)
  ));
  const [code, setCode] = useState(events[0]?.code || "");
  const [zoom, setZoom] = useState(1);
  const event = events.find((item) => item.code === code);

  if (!event) {
    return <div className="page-section"><div className="empty-message">Chưa có sơ đồ thi đấu được công bố.</div></div>;
  }

  const matches = d.matches.filter((match) => match.eventId === code);
  const knockout = matches.filter((match) => match.stage === "ko" && match.pos > 0);
  const thirdPlace = matches.find((match) => match.id.endsWith("-3RD"));
  const rounds = [...new Set(knockout.map((match) => match.round))].sort((a, b) => a - b);
  const groups = [...new Set(matches.filter((match) => match.group).map((match) => match.group))].sort();

  return (
    <div className="page-section bracket-page">
      <header className="page-title-row">
        <div>
          <p className="section-kicker">Nhánh thi đấu chính thức</p>
          <h2>Sơ đồ & vòng bảng</h2>
          <p>Kéo ngang để theo dõi toàn bộ nhánh đấu. Sơ đồ chỉ dùng để xem.</p>
        </div>
      </header>

      <div className="event-switcher" role="tablist" aria-label="Chọn nội dung">
        {events.map((item) => (
          <button
            type="button"
            key={item.code}
            className={item.code === code ? "active" : ""}
            onClick={() => setCode(item.code)}
          >
            <span>{item.code}</span>{item.name}
          </button>
        ))}
      </div>

      {event.format === "round_robin" && (
        <StandingTable
          title="Bảng xếp hạng vòng tròn"
          rows={event.standings?._RR_ || []}
          matches={matches.filter((match) => match.stage === "rr")}
        />
      )}

      {groups.length > 0 && (
        <div className="groups-grid">
          {groups.map((group) => (
            <StandingTable
              key={group}
              title={`Bảng ${group}`}
              rows={event.standings?.[group] || []}
              matches={matches.filter((match) => match.group === group)}
            />
          ))}
        </div>
      )}

      {rounds.length > 0 && (
        <section className="knockout-section">
          <div className="knockout-toolbar">
            <div><p className="section-kicker">Vòng loại trực tiếp</p><h3>{event.name}</h3></div>
            <div className="zoom-controls" aria-label="Thu phóng sơ đồ">
              <button type="button" onClick={() => setZoom(Math.max(0.7, zoom - 0.1))} aria-label="Thu nhỏ">−</button>
              <span>{Math.round(zoom * 100)}%</span>
              <button type="button" onClick={() => setZoom(Math.min(1.3, zoom + 0.1))} aria-label="Phóng to">+</button>
              <button type="button" onClick={() => setZoom(1)}>Đặt lại</button>
            </div>
          </div>
          <div className="bracket-viewport">
            <div
              className="bracket-canvas"
              style={{ transform: `scale(${zoom})`, width: `${100 / zoom}%` }}
            >
              {rounds.map((round) => {
                const roundMatches = knockout
                  .filter((match) => match.round === round)
                  .sort((a, b) => a.pos - b.pos);
                return (
                  <div className="bracket-round" key={round}>
                    <h4>{roundMatches[0]?.roundName || `Vòng ${round}`}</h4>
                    <div className="bracket-round-matches">
                      {roundMatches.map((match) => <BracketMatch match={match} key={match.id} />)}
                    </div>
                  </div>
                );
              })}
              {thirdPlace && (
                <div className="bracket-round third-place">
                  <h4>Tranh hạng 3–4</h4>
                  <div className="bracket-round-matches"><BracketMatch match={thirdPlace} /></div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
