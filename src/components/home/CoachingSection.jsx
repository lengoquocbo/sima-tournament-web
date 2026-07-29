import React from "react";
import { coaching } from "../../data/founderData.js";
import CoachingMap from "./CoachingMap.jsx";

function InfoIcon({ type }) {
  if (type === "phone") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.8 3h3l1.5 4-2 1.5a15 15 0 0 0 6.2 6.2l1.5-2 4 1.5v3c0 1.7-1.3 3-3 3A15 15 0 0 1 4 6c0-1.7 1.1-3 2.8-3Z" /></svg>;
  }
  if (type === "location") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4.5 21c.8-4.2 3.3-6.5 7.5-6.5s6.7 2.3 7.5 6.5" /></svg>;
}

export default function CoachingSection() {
  return (
    <section className="coaching-section" id="coaching" aria-labelledby="coaching-title">
      <div className="coaching-court-lines" aria-hidden="true" />
      <div className="content-width coaching-layout">
        <div className="coaching-copy">
          <p className="eyebrow">{coaching.eyebrow}</p>
          <h2 id="coaching-title">{coaching.title}</h2>
          <p className="coaching-message">{coaching.message}</p>
          <div className="coaching-description">
            {coaching.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>

        <aside className="coaching-card" aria-label="Thông tin lớp cầu lông">
          <div className="coaching-card-label">Thông tin lớp học</div>
          <div className="coaching-info">
            <div>
              <i><InfoIcon type="user" /></i>
              <span><small>Huấn luyện viên</small><strong>{coaching.coach}</strong></span>
            </div>
            <div>
              <i><InfoIcon type="phone" /></i>
              <span>
                <small>Zalo & số điện thoại</small>
                <a href={`tel:${coaching.phone}`}>{coaching.phoneDisplay}</a>
              </span>
            </div>
            <div>
              <i><InfoIcon type="location" /></i>
              <address>
                <small>Địa điểm</small>
                <strong>{coaching.venue}</strong>
                <span>{coaching.address}</span>
              </address>
            </div>
          </div>
          <CoachingMap />
          <div className="coaching-actions">
            <a
              className="coaching-primary"
              href={coaching.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Liên hệ qua Zalo
            </a>
            <a
              href={coaching.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
            <a href={coaching.mapsUrl} target="_blank" rel="noopener noreferrer">
              Xem địa điểm
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
