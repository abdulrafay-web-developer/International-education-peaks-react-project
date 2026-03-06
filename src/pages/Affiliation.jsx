import React from "react";
import "./Affiliation.css";

// NOTE:
// This page is "INSPIRED" by top university affiliation pages
// (Oxford / Cambridge / Harvard style layout)
// Code + design is custom written (not 1-to-1 copy)

export default function AffiliationPage() {
  return (
    <div className="aff-page">

      {/* ===== HERO (Oxford-style clean header) ===== */}
      <section className="aff-hero">
        <div className="aff-hero-content">
          <h1>Global Academic Affiliation</h1>
          <p>
            Strategic academic partnerships with internationally recognised
            universities to ensure quality education, research collaboration
            and global exposure.
          </p>
        </div>
      </section>

      {/* ===== IMAGE + TEXT (University website style) ===== */}
      <section className="aff-intro">
        <div className="aff-intro-text">
          <h2>Why International Affiliation Matters</h2>
          <p>
            Our affiliation model follows international best practices adopted
            by leading universities in the UK and USA. These partnerships allow
            curriculum alignment, academic audits, faculty development and
            student exchange opportunities.
          </p>
          <p>
            Through structured agreements, we ensure that our academic standards
            meet global benchmarks.
          </p>
        </div>
        <div className="aff-intro-image">
          <img
            src="./images/Oxford2.avif"
            alt="Campus"
          />
        </div>
      </section>

      {/* ===== DOCUMENTATION (Cambridge-style sections) ===== */}
      <section className="aff-docs">
        <h2>Affiliation Documentation</h2>

        <div className="docs-grid">
          <div className="doc-box">
            <h3>Memorandum of Understanding (MoU)</h3>
            <p>
              Formal agreements defining academic cooperation, quality standards
              and mutual responsibilities between institutions.
            </p>
          </div>

          <div className="doc-box">
            <h3>Academic Quality Framework</h3>
            <p>
              Continuous monitoring, curriculum review, assessment moderation
              and external academic audits.
            </p>
          </div>

          <div className="doc-box">
            <h3>Student & Faculty Mobility</h3>
            <p>
              Exchange programs, joint supervision, visiting faculty lectures
              and international research exposure.
            </p>
          </div>
        </div>
      </section>

      {/* ===== AFFILIATED UNIVERSITY (Premium & Responsive) ===== */}
<section className="aff-university">
  <div className="aff-container">

    <div className="aff-header">
      <span className="aff-badge">International Academic Partner</span>
      <h2>University of Oxford</h2>
      <p className="aff-location">United Kingdom</p>
    </div>

    <div className="aff-card">
      <div className="aff-image">
        <img
          src="./images/Oxford1.avif"
          alt="University of Oxford"
        />
      </div>

      <div className="aff-content">
        <p>
          Our affiliation with the University of Oxford reflects a strong
          commitment to academic excellence, global research collaboration,
          and international quality standards.
        </p>

        <ul>
          <li>Globally benchmarked curriculum</li>
          <li>Joint academic & research collaboration</li>
          <li>International recognition of qualifications</li>
        </ul>

        <button className="aff-btn">Read Full Affiliation</button>
      </div>
    </div>

  </div>
</section>
<hr />
    </div>
  );
}

