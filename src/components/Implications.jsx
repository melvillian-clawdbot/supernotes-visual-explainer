import styles from './Implications.module.css'

const limitations = [
  {
    title: 'Survey-based evaluation',
    desc: 'Participants rated notes in a survey outside the actual X platform. Real platform behavior may differ — e.g., engagement context, notification effects.',
  },
  {
    title: 'Compensated participation',
    desc: 'CloudResearch workers were paid $15/hour. Voluntary Community Notes contributors may have different motivations and judgment patterns.',
  },
  {
    title: 'Timing delay',
    desc: 'Supernotes are generated after initial notes exist. There is an inherent lag before the system can act on new posts.',
  },
  {
    title: 'Text-only analysis',
    desc: 'The framework does not analyze images or videos embedded in posts. Misinformation increasingly appears in multimedia form.',
  },
  {
    title: 'Sample size',
    desc: 'The study used 100 posts and 42 participants — sufficient for statistical significance, but limited generalizability across topics and post types.',
  },
]

const futureWork = [
  'Incorporate external sources from linked content in note generation',
  'Verify that cited sources actually support the expressed claims',
  'Automated discovery of reliable, credible source links',
  'Design fair writing impact credit allocation for note authors',
  'Expand to multimodal content (images, video frames)',
]

export default function Implications() {
  return (
    <section id="implications">
      <div className="section-label">Section 06</div>
      <h2>Implications &amp; Limitations</h2>

      <p>
        Supernotes demonstrates that AI can meaningfully assist in bridging viewpoint
        divides — not by picking a side, but by synthesizing information in ways
        that diverse audiences find credible and helpful.
      </p>

      {/* Key implications */}
      <div className={styles.implicationsGrid}>
        <div className="card card-accent-blue">
          <h3>Content Moderation at Scale</h3>
          <p>
            Community Notes covers hundreds of millions of posts annually.
            A system that increases the consensus rate even modestly could
            result in thousands more fact-checks reaching readers.
            The 91% failure rate represents an enormous untapped opportunity.
          </p>
        </div>

        <div className="card card-accent-amber">
          <h3>AI as a Bridge, Not an Arbiter</h3>
          <p>
            Supernotes doesn't decide what's true or false — it optimizes for
            notes that <em>diverse humans</em> find helpful. The AI's role is to
            find the synthesis that satisfies opposing viewpoints, preserving
            the crowd-sourced legitimacy of the system.
          </p>
        </div>

        <div className="card card-accent-green">
          <h3>Complementing Human Judgment</h3>
          <p>
            The ablation study confirms that pure LLM generation (61.5%) falls
            short without consensus scoring (75.2%). Human ratings, aggregated
            at scale, train the scoring model — the system learns <em>from</em> human
            judgment rather than replacing it.
          </p>
        </div>
      </div>

      <div className="divider" />

      {/* Limitations */}
      <h3>Limitations Acknowledged</h3>
      <div className={styles.limitations}>
        {limitations.map((l, i) => (
          <div key={l.title} className={styles.limitation}>
            <div className={styles.limitNum}>{String(i + 1).padStart(2, '0')}</div>
            <div>
              <strong>{l.title}</strong>
              <p>{l.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="divider" />

      {/* Future work */}
      <h3>Future Work</h3>
      <ul className={styles.futureList}>
        {futureWork.map((item) => (
          <li key={item} className={styles.futureItem}>
            <span className={styles.futureArrow}>→</span>
            {item}
          </li>
        ))}
      </ul>

      <div className="divider" />

      {/* Takeaway */}
      <div className={styles.takeaway}>
        <div className={styles.takeawayIcon}>💡</div>
        <div>
          <h3 className={styles.takeawayTitle}>Key Takeaway</h3>
          <p className={styles.takeawayText}>
            Supernotes shows that AI-assisted fact-checking doesn't require AI to
            act as truth arbiter. By training on millions of human ratings across
            diverse viewpoints and optimizing for cross-partisan consensus,
            the system amplifies the crowd's collective judgment rather than
            supplanting it. This model — AI as consensus optimizer — may be broadly
            applicable to other platforms facing similar moderation challenges.
          </p>
          <div className={styles.takeawayCitation}>
            <a href="https://arxiv.org/abs/2411.06116" target="_blank" rel="noopener noreferrer">
              arXiv:2411.06116
            </a>
            {' · '}
            <a href="https://github.com/saveski-lab/supernotes" target="_blank" rel="noopener noreferrer">
              Code on GitHub
            </a>
            {' · '}
            <span>De, Bakker, Baxter, Saveski (2024)</span>
          </div>
        </div>
      </div>
    </section>
  )
}
