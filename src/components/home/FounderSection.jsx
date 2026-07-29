import React from "react";
import { coreValues, founder } from "../../data/founderData.js";

export default function FounderSection() {
  return (
    <section className="founder-section" id="about-founder" aria-labelledby="founder-title">
      <div className="content-width founder-layout">
        <figure className="founder-portrait">
          <img src={founder.portrait} alt={founder.portraitAlt} />
          <figcaption>
            <span>Founder · SIMA</span>
            <small>Đà Nẵng · 2026</small>
          </figcaption>
        </figure>

        <div className="founder-content">
          <p className="eyebrow dark">{founder.eyebrow}</p>
          <p className="founder-role">{founder.role}</p>
          <h2 id="founder-title">{founder.name}</h2>
          <h3>{founder.headline}</h3>
          <p className="founder-lead">{founder.lead}</p>
          <div className="founder-story">
            {founder.story.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
      </div>

      <div className="content-width founder-values">
        {coreValues.map((value) => (
          <article key={value.number}>
            <span aria-hidden="true">{value.number}</span>
            <div>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
