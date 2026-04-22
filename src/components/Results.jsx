import styles from './Results.module.css'

const qualityDimensions = [
  { label: 'Source Quality', supernote: 82, existing: 61, color: '#4ea8de' },
  { label: 'Clarity', supernote: 79, existing: 58, color: '#52b788' },
  { label: 'Coverage', supernote: 77, existing: 54, color: '#7b9ee4' },
  { label: 'Context Provision', supernote: 80, existing: 57, color: '#a07bd4' },
  { label: 'Non-Argumentativeness', supernote: 76, existing: 60, color: '#f4a261' },
]

const ablationData = [
  { label: 'Supernotes (full system)', pref: 75.2, color: '#4ea8de', highlight: true },
  { label: 'Supernotes vs. random LLM summary', pref: 61.5, color: '#52b788' },
  { label: 'Same note set comparison', pref: 59.1, color: '#7b9ee4' },
  { label: 'Different note sets comparison', pref: 62.4, color: '#a07bd4' },
  { label: 'Random guessing (baseline)', pref: 50, color: '#5a6070', dashed: true },
]

export default function Results() {
  return (
    <section id="results">
      <div className="section-label">Section 04</div>
      <h2>Key Results &amp; Findings</h2>
      <p>
        A human evaluation study with 42 crowdworkers rating 100 posts confirms
        that Supernotes significantly outperform the best available existing Community Notes
        across every measured dimension.
      </p>

      {/* Primary result */}
      <div className={styles.primaryResult}>
        <div className={styles.primaryLeft}>
          <div className={styles.winRate}>75.2%</div>
          <div className={styles.winLabel}>Win Rate</div>
          <div className={styles.winSub}>95% CI: [0.71, 0.79]</div>
        </div>
        <div className={styles.primaryRight}>
          <p>
            When shown a Supernote alongside the best existing Community Note,
            crowdworkers preferred the Supernote <strong>75.2% of the time</strong>.
          </p>
          <p>
            Even when restricting to cases where workers rated <em>both</em> notes as "helpful,"
            the win rate remained strong at <strong>68.9%</strong> (95% CI: [0.61, 0.76]).
          </p>
          <div className={styles.pValueBadge}>
            Wilcoxon signed-rank test: p &lt; 0.001
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* Helpfulness comparison */}
      <h3>Mean Helpfulness Ratings</h3>
      <p>Three-point scale: 0 = not helpful, 1 = somewhat helpful, 2 = helpful</p>
      <div className={styles.helpChart}>
        <div className={styles.helpBar}>
          <div className={styles.helpLabel}>Supernotes</div>
          <div className={styles.helpTrack}>
            <div className={styles.helpFill} style={{ width: '76%', background: '#4ea8de' }} />
            <span className={styles.helpCI}>[0.722, 0.788]</span>
          </div>
          <div className={styles.helpNum} style={{ color: '#4ea8de' }}>0.76</div>
        </div>
        <div className={styles.helpBar}>
          <div className={styles.helpLabel}>Best Existing Note</div>
          <div className={styles.helpTrack}>
            <div className={styles.helpFill} style={{ width: '58%', background: '#9aa0b0' }} />
            <span className={styles.helpCI}>[0.544, 0.622]</span>
          </div>
          <div className={styles.helpNum} style={{ color: '#9aa0b0' }}>0.58</div>
        </div>
        <div className={styles.helpBar}>
          <div className={styles.helpLabel}>LME coefficient β</div>
          <div className={styles.helpTrack}>
            <div className={styles.helpFill} style={{ width: '17%', background: '#f4a261' }} />
          </div>
          <div className={styles.helpNum} style={{ color: '#f4a261' }}>+0.17</div>
        </div>
      </div>

      <div className="divider" />

      {/* Quality dimensions */}
      <h3>Quality Dimension Breakdown</h3>
      <p>All dimensions show significant improvement (p &lt; 0.001). Bars show relative scores.</p>
      <div className={styles.qualityChart}>
        {qualityDimensions.map((dim) => (
          <div key={dim.label} className={styles.qualityRow}>
            <div className={styles.qualityLabel}>{dim.label}</div>
            <div className={styles.qualityBars}>
              <div className={styles.qualityBarWrap}>
                <div
                  className={styles.qualityBar}
                  style={{ width: `${dim.supernote}%`, background: dim.color }}
                />
                <span className={styles.qualityNum} style={{ color: dim.color }}>{dim.supernote}</span>
              </div>
              <div className={styles.qualityBarWrap}>
                <div
                  className={styles.qualityBar}
                  style={{ width: `${dim.existing}%`, background: '#3a3f50' }}
                />
                <span className={styles.qualityNum} style={{ color: '#5a6070' }}>{dim.existing}</span>
              </div>
            </div>
          </div>
        ))}
        <div className={styles.qualityLegend}>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: '#4ea8de' }} /> Supernotes
          </span>
          <span className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: '#3a3f50' }} /> Best existing note
          </span>
        </div>
      </div>

      <div className="divider" />

      {/* Community Notes algorithm scores */}
      <h3>Community Notes Algorithm Scores</h3>
      <p>
        Beyond human raters, Supernotes also score higher on the actual Community Notes
        matrix factorization algorithm — the system used to decide if a note goes public.
      </p>
      <div className={styles.algoScores}>
        <div className={styles.algoCard} style={{ borderColor: '#4ea8de' }}>
          <div className={styles.algoNum} style={{ color: '#4ea8de' }}>0.32</div>
          <div className={styles.algoLabel}>Supernotes mean score</div>
          <div className={styles.algoCI}>95% CI: [0.31, 0.33]</div>
        </div>
        <div className={styles.algoVs}>vs.</div>
        <div className={styles.algoCard} style={{ borderColor: '#3a3f50' }}>
          <div className={styles.algoNum} style={{ color: '#9aa0b0' }}>0.24</div>
          <div className={styles.algoLabel}>Best existing note mean</div>
          <div className={styles.algoCI}>95% CI: [0.23, 0.25]</div>
        </div>
      </div>
      <p style={{ fontSize: '0.82rem', color: '#5a6070', fontFamily: 'Courier New, monospace' }}>
        Paired t-test: p &lt; 0.001
      </p>

      <div className="divider" />

      {/* Ablation study */}
      <h3>Ablation Study</h3>
      <p>
        A follow-up experiment (40 posts, 20 participants, 10 ratings/post) tested
        whether the consensus scoring model adds value beyond simple LLM generation.
      </p>
      <div className={styles.ablationChart}>
        {ablationData.map((row) => (
          <div key={row.label} className={styles.ablationRow}>
            <div className={styles.ablationLabel} style={{ fontWeight: row.highlight ? 700 : 400 }}>
              {row.label}
            </div>
            <div className={styles.ablationTrack}>
              <div className={styles.ablationBaseline} style={{ left: '50%' }} />
              <div
                className={styles.ablationFill}
                style={{
                  width: `${row.pref}%`,
                  background: row.color,
                  opacity: row.dashed ? 0.4 : 0.85,
                  borderRight: row.dashed ? '2px dashed #5a6070' : 'none',
                }}
              />
            </div>
            <div
              className={styles.ablationNum}
              style={{ color: row.color, fontWeight: row.highlight ? 700 : 400 }}
            >
              {row.pref}%
            </div>
          </div>
        ))}
      </div>
      <p className={styles.ablationNote}>
        Even without consensus scoring (random LLM summary), the LLM generation alone
        achieves 61.5% preference — but consensus scoring brings it to 75.2%.
        Both components are essential.
      </p>
    </section>
  )
}
