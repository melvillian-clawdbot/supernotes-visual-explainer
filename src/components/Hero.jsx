import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.badge}>
        <span className={styles.badgeTag}>arXiv 2411.06116</span>
        <span className={styles.badgeTag}>Google DeepMind &amp; MIT</span>
        <span className={styles.badgeTag}>NeurIPS 2024 Workshop</span>
      </div>

      <h1 className={styles.title}>
        <span className={styles.super}>Super</span>notes
      </h1>
      <p className={styles.subtitle}>
        Driving Consensus in Crowd-Sourced Fact-Checking
      </p>

      <div className={styles.crisis}>
        <span className={styles.crisisNumber}>91%</span>
        <p className={styles.crisisText}>
          of Community Notes proposed on X never reach consensus —<br />
          leaving false information unchecked at scale.
        </p>
      </div>

      <div className="stat-grid">
        <div className="stat-box">
          <div className="stat-number">75.2%</div>
          <div className="stat-label">User preference for Supernotes</div>
        </div>
        <div className="stat-box">
          <div className="stat-number amber">100</div>
          <div className="stat-label">Posts evaluated</div>
        </div>
        <div className="stat-box">
          <div className="stat-number green">0.85</div>
          <div className="stat-label">Model AUC score</div>
        </div>
        <div className="stat-box">
          <div className="stat-number">2.1M</div>
          <div className="stat-label">Training ratings used</div>
        </div>
      </div>

      <div className={styles.authors}>
        <p className={styles.authorsLabel}>Authors</p>
        <p className={styles.authorsList}>
          Soham De &middot; Michiel A. Bakker &middot; Jay Baxter &middot; Martin Saveski
        </p>
        <p className={styles.affiliations}>Google DeepMind &middot; University of Washington</p>
      </div>

      <a className={styles.scrollCue} href="#problem">
        <span>Explore the research</span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 3v10M3 9l5 5 5-5" stroke="#4ea8de" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </section>
  )
}
