import React from "react";
import { achievements } from "../../data/founderData.js";

function AchievementIcon({ type }) {
  if (type === "star") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6-4.4-4.3 6.1-.9L12 3Z" />
      </svg>
    );
  }
  if (type === "trophy") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 4h8v4c0 3.2-1.6 5-4 5s-4-1.8-4-5V4Z" />
        <path d="M8 6H5v1c0 2.2 1.2 3.5 3.4 4M16 6h3v1c0 2.2-1.2 3.5-3.4 4M12 13v4M8 20h8M9 17h6" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="9" r="5" />
      <path d="m9 13-2 8 5-3 5 3-2-8" />
    </svg>
  );
}

export default function AchievementsSection() {
  return (
    <section className="achievements-section" id="achievements" aria-labelledby="achievements-title">
      <div className="content-width">
        <header className="home-section-heading">
          <div>
            <p className="eyebrow dark">Hành trình & Thành tích</p>
            <h2 id="achievements-title">Dấu ấn trong thi đấu và huấn luyện</h2>
          </div>
          <p>
            Những thành tích được tạo nên từ quá trình thi đấu, huấn luyện và đồng hành
            cùng phong trào cầu lông tại Quảng Nam, Đà Nẵng.
          </p>
        </header>

        <div className="achievement-grid">
          {achievements.map((achievement) => (
            <article
              className={`achievement-card ${achievement.featured ? "featured" : ""}`}
              key={achievement.number}
            >
              <header>
                <span>{achievement.number}</span>
                <i><AchievementIcon type={achievement.icon} /></i>
              </header>
              <div className="achievement-award">{achievement.award}</div>
              <h3>{achievement.title}</h3>
              <p>{achievement.event}</p>
              {achievement.details && (
                <ul>
                  {achievement.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
