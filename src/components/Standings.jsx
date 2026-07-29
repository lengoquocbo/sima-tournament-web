import React, { useState } from "react";

function Medal({ rank }) {
  const place = String(rank).charAt(0);
  if (!["1", "2", "3"].includes(place)) return <span className="plain-rank">{rank}</span>;
  return <span className={`medal medal-${place}`}>{place}</span>;
}

export default function Standings({ d }) {
  const events = d.events.filter((event) => (
    event.ranking?.length || Object.keys(event.standings || {}).length
  ));
  const [code, setCode] = useState(events[0]?.code || "");
  const event = events.find((item) => item.code === code);

  if (!event) {
    return <div className="page-section"><div className="empty-message">Kết quả đang được Ban tổ chức cập nhật.</div></div>;
  }

  const ranking = event.ranking || [];
  const podium = ranking.filter((row) => ["1", "2", "3–4", "3"].includes(row.rankLabel)).slice(0, 4);

  return (
    <div className="page-section standings-page">
      <header className="page-title-row">
        <div>
          <p className="section-kicker">Thành tích thi đấu</p>
          <h2>Kết quả & xếp hạng</h2>
          <p>Kết quả được cập nhật sau khi Ban tổ chức xác nhận trận đấu.</p>
        </div>
      </header>

      <div className="event-switcher">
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

      <section className="ranking-section">
        <div className="ranking-heading">
          <div><p className="section-kicker">Xếp hạng chung cuộc</p><h3>{event.name}</h3></div>
          <span>{ranking.length ? "Đã có kết quả" : "Đang thi đấu"}</span>
        </div>
        {ranking.length ? (
          <>
            <div className="podium-list">
              {podium.map((row, index) => (
                <article key={`${row.rankLabel}-${row.display?.id || index}`}>
                  <Medal rank={row.rankLabel} />
                  <div>
                    <strong>{row.display?.name || "Chưa xác định"}</strong>
                    <span>{row.display?.club || "Không ghi đơn vị"}</span>
                  </div>
                  <small>Hạng {row.rankLabel}</small>
                </article>
              ))}
            </div>
            {ranking.length > podium.length && (
              <div className="responsive-table ranking-table">
                <table>
                  <thead><tr><th>Hạng</th><th>Vận động viên / Đội</th><th>Đơn vị / CLB</th></tr></thead>
                  <tbody>
                    {ranking.slice(podium.length).map((row, index) => (
                      <tr key={`${row.rankLabel}-${row.display?.id || index}`}>
                        <td><strong>{row.rankLabel}</strong></td>
                        <td>{row.display?.name}</td>
                        <td>{row.display?.club || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        ) : (
          <div className="empty-message compact-empty">
            Nội dung đang thi đấu, chưa xác định xếp hạng chung cuộc.
          </div>
        )}
      </section>
    </div>
  );
}
