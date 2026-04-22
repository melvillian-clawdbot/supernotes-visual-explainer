import styles from './Problem.module.css'

export default function Problem() {
  return (
    <section id="problem">
      <div className="section-label">Section 01</div>
      <h2>The Consensus Crisis</h2>
      <p>
        X's Community Notes is one of the most ambitious crowd-sourced fact-checking
        systems ever deployed. Anyone can propose a note on any post. But there's a
        fundamental problem: notes only appear publicly when they achieve consensus
        across a <em>diverse</em> set of raters.
      </p>

      <div className={styles.explainer}>
        <h3>How Community Notes Works</h3>
        <p>
          The platform uses <strong>Bridging-Based Ranking</strong> — a matrix
          factorization algorithm that identifies users with <em>opposing viewpoints</em>.
          A note must be deemed helpful by users from across the political spectrum
          to be displayed publicly as "Currently Rated Helpful."
        </p>
        <p>
          This design prevents partisan notes from gaming the system. But it also
          creates an extremely high bar for consensus — one that most notes never clear.
        </p>
      </div>

      {/* Funnel Diagram */}
      <div className={styles.funnelContainer}>
        <h3>The Consensus Funnel</h3>
        <p className={styles.funnelSubtitle}>What happens to proposed Community Notes</p>
        <div className={styles.funnel}>
          <div className={styles.funnelStep} style={{ '--width': '100%', '--color': '#4ea8de' }}>
            <div className={styles.funnelBar} />
            <div className={styles.funnelLabel}>
              <span className={styles.funnelPct}>100%</span>
              <span className={styles.funnelDesc}>Posts where a note is proposed</span>
            </div>
          </div>
          <div className={styles.funnelStep} style={{ '--width': '60%', '--color': '#7b9cc4' }}>
            <div className={styles.funnelBar} />
            <div className={styles.funnelLabel}>
              <span className={styles.funnelPct}>~60%</span>
              <span className={styles.funnelDesc}>Notes with enough rater participation</span>
            </div>
          </div>
          <div className={styles.funnelStep} style={{ '--width': '28%', '--color': '#9e7a4a' }}>
            <div className={styles.funnelBar} />
            <div className={styles.funnelLabel}>
              <span className={styles.funnelPct}>~28%</span>
              <span className={styles.funnelDesc}>Notes rated "Needs More Ratings"</span>
            </div>
          </div>
          <div className={styles.funnelStep} style={{ '--width': '9%', '--color': '#f4a261' }}>
            <div className={styles.funnelBar} />
            <div className={styles.funnelLabel}>
              <span className={styles.funnelPct}>9%</span>
              <span className={styles.funnelDesc}>Notes reaching "Currently Rated Helpful"</span>
            </div>
          </div>
        </div>
        <p className={styles.funnelNote}>
          91% of posts with at least one proposed note never receive a publicly visible correction.
        </p>
      </div>

      <div className="divider" />

      {/* Example note */}
      <h3>Why Is Consensus So Hard?</h3>
      <p>
        The core challenge is <em>viewpoint diversity</em>. A note that a liberal
        rater finds helpful might be seen as biased by a conservative rater —
        and vice versa. The matrix factorization algorithm is specifically designed
        to detect and require cross-partisan agreement.
      </p>

      <div className={styles.noteExample}>
        <div className={styles.noteHeader}>
          <span className={styles.noteStatus}>Needs More Ratings</span>
          <span className={styles.noteIcon}>📋 Example Community Note</span>
        </div>
        <div className={styles.noteBody}>
          <p className={styles.noteText}>
            "This claim lacks context. Studies show vaccine efficacy against severe disease
            remains high even as protection against infection wanes. The post conflates two
            different measures of effectiveness."
          </p>
          <div className={styles.noteTags}>
            <span className="tag tag-blue">Sources cited</span>
            <span className="tag tag-amber">Partially correct</span>
          </div>
        </div>
        <div className={styles.noteRatings}>
          <div className={styles.ratingBar}>
            <span className={styles.ratingLabel}>Helpful</span>
            <div className={styles.ratingTrack}>
              <div className={styles.ratingFill} style={{ width: '35%', background: '#52b788' }} />
            </div>
            <span className={styles.ratingPct}>35%</span>
          </div>
          <div className={styles.ratingBar}>
            <span className={styles.ratingLabel}>Somewhat helpful</span>
            <div className={styles.ratingTrack}>
              <div className={styles.ratingFill} style={{ width: '28%', background: '#9aa0b0' }} />
            </div>
            <span className={styles.ratingPct}>28%</span>
          </div>
          <div className={styles.ratingBar}>
            <span className={styles.ratingLabel}>Not helpful</span>
            <div className={styles.ratingTrack}>
              <div className={styles.ratingFill} style={{ width: '37%', background: '#e07070' }} />
            </div>
            <span className={styles.ratingPct}>37%</span>
          </div>
        </div>
        <p className={styles.noteFooter}>
          Despite having some helpful ratings, this note fails to bridge the viewpoint gap
          — raters with opposing political embeddings rate it very differently.
        </p>
      </div>

      <div className="card card-accent-blue" style={{ marginTop: '1.5rem' }}>
        <h3>The Opportunity</h3>
        <p style={{ margin: 0 }}>
          What if AI could synthesize the <em>best aspects</em> of multiple proposed notes
          into a single note more likely to earn cross-partisan consensus?
          That's the core proposition of Supernotes.
        </p>
      </div>
    </section>
  )
}
