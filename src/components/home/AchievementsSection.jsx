import React, { useEffect, useRef, useState } from "react";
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
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const moveTo = (nextIndex) => {
    const normalizedIndex = (nextIndex + achievements.length) % achievements.length;
    const track = trackRef.current;
    const card = track?.children[normalizedIndex];

    if (!track || !card) return;
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft,
      behavior: "smooth",
    });
    setActiveIndex(normalizedIndex);
  };

  useEffect(() => {
    if (isPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((currentIndex) => {
        const nextIndex = (currentIndex + 1) % achievements.length;
        const track = trackRef.current;
        const card = track?.children[nextIndex];
        if (track && card) {
          track.scrollTo({
            left: card.offsetLeft - track.offsetLeft,
            behavior: "smooth",
          });
        }
        return nextIndex;
      });
    }, 4500);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const syncActiveCard = () => {
    const track = trackRef.current;
    if (!track) return;

    const closestIndex = Array.from(track.children).reduce((closest, card, index) => (
      Math.abs(card.offsetLeft - track.scrollLeft)
        < Math.abs(track.children[closest].offsetLeft - track.scrollLeft)
        ? index
        : closest
    ), 0);

    setActiveIndex(closestIndex);
  };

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

        <div
          className="achievement-carousel"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
          onPointerDown={() => setIsPaused(true)}
          onPointerUp={() => setIsPaused(false)}
        >
          <div className="achievement-carousel-toolbar">
            <div className="achievement-progress" aria-live="polite">
              <strong>{String(activeIndex + 1).padStart(2, "0")}</strong>
              <span aria-hidden="true" />
              <small>{String(achievements.length).padStart(2, "0")}</small>
            </div>
            <div className="achievement-controls">
              <button type="button" onClick={() => moveTo(activeIndex - 1)} aria-label="Xem thành tích trước">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m15 5-7 7 7 7" />
                </svg>
              </button>
              <button type="button" onClick={() => moveTo(activeIndex + 1)} aria-label="Xem thành tích tiếp theo">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m9 5 7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div className="achievement-track" ref={trackRef} onScroll={syncActiveCard}>
            {achievements.map((achievement, index) => (
              <article
                className={`achievement-card ${achievement.featured ? "featured" : ""}`}
                key={achievement.number}
                data-number={achievement.number}
                aria-label={`Thành tích ${index + 1} trên ${achievements.length}`}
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

          <div className="achievement-dots" aria-label="Chọn thành tích">
            {achievements.map((achievement, index) => (
              <button
                type="button"
                className={index === activeIndex ? "active" : ""}
                key={achievement.number}
                onClick={() => moveTo(index)}
                aria-label={`Đến thành tích ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
