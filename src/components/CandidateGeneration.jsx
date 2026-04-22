import styles from './CandidateGeneration.module.css'

const candidates = [
  {
    id: 'A',
    type: 'Factual Correction',
    score: 0.81,
    color: '#52b788',
    text: 'The unemployment figure cited (3.9%) refers to the U3 rate, which excludes discouraged workers and part-time workers seeking full-time employment. The broader U6 measure stands at 7.4%. Both are official BLS metrics measuring different aspects of labor underutilization.',
    tags: ['Factual', 'Sources cited', 'Neutral tone'],
    selected: true,
  },
  {
    id: 'B',
    type: 'Context-Adding',
    score: 0.64,
    color: '#4ea8de',
    text: 'This statistic comes from the Bureau of Labor Statistics monthly jobs report. The figure represents the official unemployment rate but uses a specific definition. Multiple unemployment measures exist that capture different populations of workers.',
    tags: ['Context', 'Explanatory'],
    selected: false,
  },
  {
    id: 'C',
    type: 'Source-Citing',
    score: 0.59,
    color: '#7b9ee4',
    text: 'According to BLS data (bls.gov/news.release/empsit.nr0.htm), the headline unemployment rate and broader measures differ significantly. The post does not clarify which measure is referenced.',
    tags: ['Source-linked', 'Brief'],
    selected: false,
  },
  {
    id: 'D',
    type: 'Argumentative (Filtered)',
    score: 0.31,
    color: '#e07070',
    text: 'The post is misleading — cherry-picking the lowest unemployment measure while ignoring millions of workers who have given up looking for jobs or are underemployed. This is a common political talking point.',
    tags: ['Opinionated', 'Filtered out'],
    selected: false,
    filtered: true,
  },
]

export default function CandidateGeneration() {
  return (
    <section id="candidates">
      <div className="section-label">Section 03</div>
      <h2>Candidate Generation</h2>
      <p>
        Rather than generating a single note, Supernotes generates 100 diverse
        candidate notes per post using GPT-4o-mini with high temperature settings.
        This diversity is critical — it ensures the scoring model has a rich space
        to find the optimal consensus candidate.
      </p>

      {/* Generation parameters */}
      <div className={styles.params}>
        <div className={styles.param}>
          <span className={styles.paramKey}>Model</span>
          <span className={styles.paramVal}>GPT-4o-mini</span>
        </div>
        <div className={styles.param}>
          <span className={styles.paramKey}>Candidates / post</span>
          <span className={styles.paramVal}>100</span>
        </div>
        <div className={styles.param}>
          <span className={styles.paramKey}>Temperature</span>
          <span className={styles.paramVal}>0.95</span>
        </div>
        <div className={styles.param}>
          <span className={styles.paramKey}>top_p</span>
          <span className={styles.paramVal}>0.8</span>
        </div>
        <div className={styles.param}>
          <span className={styles.paramKey}>Max length</span>
          <span className={styles.paramVal}>280 chars</span>
        </div>
        <div className={styles.param}>
          <span className={styles.paramKey}>Input notes status</span>
          <span className={styles.paramVal}>Needs More Ratings</span>
        </div>
      </div>

      <div className="divider" />

      <h3>What the LLM Is Given</h3>
      <p>
        Each generation prompt includes: the original post text, the set of existing
        community notes, per-note helpfulness ratings, and aggregated feedback tags
        (e.g., "Sources cited," "Argument may be flawed"). The LLM is instructed to
        write a note that is factually accurate, neutral, and helpful to readers
        regardless of their political viewpoint.
      </p>

      <div className="divider" />

      <h3>Example: Multiple Candidates for One Post</h3>
      <p className={styles.examplePost}>
        Post: "Unemployment is at a record low 3.9% — the economy has never been stronger."
      </p>

      <div className={styles.candidates}>
        {candidates.map((c) => (
          <div
            key={c.id}
            className={`${styles.candidate} ${c.selected ? styles.selected : ''} ${c.filtered ? styles.filteredOut : ''}`}
          >
            <div className={styles.candidateHeader}>
              <div className={styles.candidateMeta}>
                <span className={styles.candidateId} style={{ background: c.color + '20', color: c.color }}>
                  Candidate {c.id}
                </span>
                <span className={styles.candidateType}>{c.type}</span>
              </div>
              <div className={styles.scoreContainer}>
                <div className={styles.scoreLabel}>Consensus score</div>
                <div className={styles.scoreBar}>
                  <div
                    className={styles.scoreFill}
                    style={{ width: `${c.score * 100}%`, background: c.color }}
                  />
                </div>
                <div className={styles.scoreNum} style={{ color: c.color }}>
                  {c.score.toFixed(2)}
                </div>
              </div>
            </div>
            <p className={styles.candidateText}>"{c.text}"</p>
            <div className={styles.candidateTags}>
              {c.tags.map(t => (
                <span key={t} className={`tag ${c.filtered ? 'tag-amber' : c.selected ? 'tag-green' : 'tag-blue'}`}>
                  {t}
                </span>
              ))}
              {c.selected && <span className={styles.selectedBadge}>Selected as Supernote</span>}
              {c.filtered && <span className={styles.filteredBadge}>Eliminated by filter</span>}
            </div>
          </div>
        ))}
      </div>

      <div className="divider" />

      <h3>Principle Alignment Filters</h3>
      <div className={styles.filtersGrid}>
        <div className={styles.filter}>
          <div className={styles.filterNum} style={{ color: '#4ea8de' }}>01</div>
          <div>
            <strong>Neutral Language</strong>
            <p>LLM evaluates whether the candidate uses biased or non-neutral framing. Partisan or emotionally loaded language triggers rejection.</p>
          </div>
        </div>
        <div className={styles.filter}>
          <div className={styles.filterNum} style={{ color: '#4ea8de' }}>02</div>
          <div>
            <strong>No Speculation or Opinions</strong>
            <p>Candidates expressing opinions, predictions, or unverifiable claims are removed to ensure notes stick to verifiable facts.</p>
          </div>
        </div>
        <div className={styles.filter}>
          <div className={styles.filterNum} style={{ color: '#f4a261' }}>03</div>
          <div>
            <strong>Valid External Links</strong>
            <p>Any cited URLs are validated. Broken, paywalled, or unrelated links result in rejection. This filter removes approximately 8% of candidates.</p>
          </div>
        </div>
        <div className={styles.filter}>
          <div className={styles.filterNum} style={{ color: '#4ea8de' }}>04</div>
          <div>
            <strong>Character Limit</strong>
            <p>Notes must be 280 characters or fewer (excluding links) to match Community Notes platform constraints.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
