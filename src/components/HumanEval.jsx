import styles from './HumanEval.module.css'

const ratingScales = [
  { scale: 'Helpfulness', options: ['Not helpful', 'Somewhat helpful', 'Helpful'], type: '3-point' },
  { scale: 'Source quality', options: ['Poor', 'Adequate', 'Good', 'Very good', 'Excellent'], type: '5-point Likert' },
  { scale: 'Clarity', options: ['Strongly disagree', '...', 'Strongly agree'], type: '5-point Likert' },
  { scale: 'Coverage', options: ['Strongly disagree', '...', 'Strongly agree'], type: '5-point Likert' },
  { scale: 'Context provision', options: ['Strongly disagree', '...', 'Strongly agree'], type: '5-point Likert' },
  { scale: 'Non-argumentativeness', options: ['Strongly disagree', '...', 'Strongly agree'], type: '5-point Likert' },
]

const postCriteria = [
  'English language only',
  'Under 280 characters (text only, no videos)',
  'Created within one month of experiment',
  'Time cutoff: 1 hour after third note posted',
  'Supernote consensus score > 0.4',
  'Supernote scored higher than best existing note',
]

export default function HumanEval() {
  return (
    <section id="human-eval">
      <div className="section-label">Section 05</div>
      <h2>Human Evaluation Deep Dive</h2>
      <p>
        The team conducted a rigorous crowdsourced evaluation comparing Supernotes
        against the best existing Community Notes in a blind, head-to-head design.
      </p>

      {/* Study design overview */}
      <div className={styles.designGrid}>
        <div className={styles.designCard}>
          <div className={styles.designNum} style={{ color: '#4ea8de' }}>42</div>
          <div className={styles.designLabel}>Participants</div>
          <div className={styles.designNote}>Recruited via CloudResearch, $15/hour compensation</div>
        </div>
        <div className={styles.designCard}>
          <div className={styles.designNum} style={{ color: '#f4a261' }}>100</div>
          <div className={styles.designLabel}>Posts evaluated</div>
          <div className={styles.designNote}>Balanced left/right political leaning quotas</div>
        </div>
        <div className={styles.designCard}>
          <div className={styles.designNum} style={{ color: '#52b788' }}>1,008</div>
          <div className={styles.designLabel}>Total ratings collected</div>
          <div className={styles.designNote}>12 randomly ordered posts per participant</div>
        </div>
        <div className={styles.designCard}>
          <div className={styles.designNum} style={{ color: '#a07bd4' }}>25.5</div>
          <div className={styles.designLabel}>Median minutes to complete</div>
          <div className={styles.designNote}>University of Washington IRB approved</div>
        </div>
      </div>

      <div className="divider" />

      {/* Survey structure */}
      <h3>Survey Structure</h3>
      <div className={styles.surveyFlow}>
        <div className={styles.flowStep}>
          <div className={styles.flowStepNum}>1</div>
          <div>
            <strong>Post shown to participant</strong>
            <p>Participants see the original X post. No context about whether it's controversial.</p>
          </div>
        </div>
        <div className={styles.flowArrow}>↓</div>
        <div className={styles.flowStep}>
          <div className={styles.flowStepNum}>2</div>
          <div>
            <strong>Two notes shown in random order (blinded)</strong>
            <p>One is the Supernote, one is the best existing Community Note. Labels are hidden — participants don't know which is AI-generated.</p>
          </div>
        </div>
        <div className={styles.flowArrow}>↓</div>
        <div className={styles.flowStep}>
          <div className={styles.flowStepNum}>3</div>
          <div>
            <strong>Rate each note independently</strong>
            <p>3-point helpfulness scale matching the actual Community Notes platform rating options.</p>
          </div>
        </div>
        <div className={styles.flowArrow}>↓</div>
        <div className={styles.flowStep}>
          <div className={styles.flowStepNum}>4</div>
          <div>
            <strong>Rate 5 quality dimensions per note</strong>
            <p>5-point Likert scale statements on source quality, clarity, coverage, context, and argumentativeness.</p>
          </div>
        </div>
        <div className={styles.flowArrow}>↓</div>
        <div className={styles.flowStep}>
          <div className={styles.flowStepNum}>5</div>
          <div>
            <strong>Head-to-head preference choice</strong>
            <p>Which note would be more helpful to display publicly on the post?</p>
          </div>
        </div>
      </div>

      <div className="divider" />

      {/* Rating scales */}
      <h3>Rating Scales Used</h3>
      <div className={styles.scalesTable}>
        <div className={styles.scalesHeader}>
          <span>Dimension</span>
          <span>Scale Type</span>
          <span>Options</span>
        </div>
        {ratingScales.map((s) => (
          <div key={s.scale} className={styles.scalesRow}>
            <span className={styles.scaleName}>{s.scale}</span>
            <span className={styles.scaleType}>{s.type}</span>
            <span className={styles.scaleOptions}>{s.options.join(' / ')}</span>
          </div>
        ))}
      </div>

      <div className="divider" />

      {/* Post selection criteria */}
      <h3>Post Selection Criteria</h3>
      <p>Not every post was eligible. Posts had to meet all of the following:</p>
      <ul className={styles.criteriaList}>
        {postCriteria.map((c) => (
          <li key={c} className={styles.criteriaItem}>
            <span className={styles.criteriaCheck}>✓</span>
            {c}
          </li>
        ))}
      </ul>

      <div className="divider" />

      {/* Statistical analysis */}
      <h3>Statistical Analysis</h3>
      <div className={styles.statsGrid}>
        <div className={styles.statItem}>
          <div className={styles.statItemLabel}>Primary comparison</div>
          <div className={styles.statItemVal}>Wilcoxon signed-rank test</div>
          <div className={styles.statItemNote}>Non-parametric, paired design</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statItemLabel}>Mixed-effects model</div>
          <div className={styles.statItemVal}>β = 0.17, p &lt; 0.001</div>
          <div className={styles.statItemNote}>Controlling for participant &amp; post variability</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statItemLabel}>Win rate test</div>
          <div className={styles.statItemVal}>β₀ = 0.75, p &lt; 0.001</div>
          <div className={styles.statItemNote}>Intercept-only mixed-effects model</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statItemLabel}>Algorithm score test</div>
          <div className={styles.statItemVal}>Paired t-test, p &lt; 0.001</div>
          <div className={styles.statItemNote}>Community Notes matrix factorization</div>
        </div>
      </div>

      <div className="card card-accent-green" style={{ marginTop: '1.5rem' }}>
        <h3>Jury Evaluation (Offline)</h3>
        <p style={{ margin: 0 }}>
          Beyond human raters, the paper also evaluates the Personalized Helpfulness Model's
          ability to predict real Community Notes consensus. The jury aggregation achieves
          precision@1 = <strong>0.70</strong> — 1.94x better than random guessing baseline —
          meaning it correctly identifies the note most likely to reach "Currently Rated Helpful"
          70% of the time when shown two options.
        </p>
      </div>
    </section>
  )
}
