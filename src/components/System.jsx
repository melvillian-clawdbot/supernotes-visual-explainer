import styles from './System.module.css'

const pipelineSteps = [
  {
    num: '01',
    title: 'Input Collection',
    desc: 'A post with existing Community Notes (status: "Needs More Ratings") is collected. Notes, their helpfulness tags, and aggregated rater feedback are all gathered.',
    color: '#4ea8de',
  },
  {
    num: '02',
    title: 'LLM Candidate Generation',
    desc: 'GPT-4o-mini generates 100 diverse candidate Supernotes using temperature=0.95 and top_p=0.8. Prompts vary style, angle, and emphasis to maximize candidate diversity.',
    color: '#7b9ee4',
  },
  {
    num: '03',
    title: 'Principle Alignment Filters',
    desc: '4 filters eliminate candidates: (1) biased/non-neutral language, (2) speculation or opinions, (3) invalid external links (8% rejection rate), (4) over 280 characters.',
    color: '#f4a261',
  },
  {
    num: '04',
    title: 'Consensus Scoring (PHM)',
    desc: 'A neural network (10 layers, AUC=0.85) scores each candidate. Trained on 2.1M historical Community Notes ratings, it predicts how a diverse jury of raters would respond.',
    color: '#52b788',
  },
  {
    num: '05',
    title: 'Jury Aggregation',
    desc: 'Random raters are sampled from Community Notes data. PHM predicts individual ratings, then the Community Notes matrix factorization algorithm aggregates them. Jury precision@1 = 0.70 (1.94x baseline).',
    color: '#a07bd4',
  },
  {
    num: '06',
    title: 'Top Supernote Surfaced',
    desc: 'The highest-scoring candidate is selected as the Supernote — the AI-generated note most likely to earn broad, cross-partisan consensus.',
    color: '#4ea8de',
  },
]

export default function System() {
  return (
    <section id="system">
      <div className="section-label">Section 02</div>
      <h2>The Supernotes System</h2>
      <p>
        Supernotes is a two-stage pipeline: first generate diverse candidate notes
        with an LLM, then use a learned consensus-scoring model to identify which
        candidate is most likely to earn cross-partisan agreement.
      </p>

      {/* Pipeline SVG diagram */}
      <div className={styles.pipelineDiagram}>
        <div className={styles.diagramBox} style={{ borderColor: '#4ea8de' }}>
          <div className={styles.diagramIcon}>📝</div>
          <div className={styles.diagramLabel}>Post + Existing Notes</div>
        </div>
        <div className={styles.arrow}>→</div>
        <div className={styles.diagramBox} style={{ borderColor: '#7b9ee4' }}>
          <div className={styles.diagramIcon}>🤖</div>
          <div className={styles.diagramLabel}>GPT-4o-mini Generation (×100)</div>
        </div>
        <div className={styles.arrow}>→</div>
        <div className={styles.diagramBox} style={{ borderColor: '#f4a261' }}>
          <div className={styles.diagramIcon}>🔍</div>
          <div className={styles.diagramLabel}>Filters &amp; Scoring</div>
        </div>
        <div className={styles.arrow}>→</div>
        <div className={styles.diagramBox} style={{ borderColor: '#52b788' }}>
          <div className={styles.diagramIcon}>✓</div>
          <div className={styles.diagramLabel}>Best Supernote</div>
        </div>
      </div>

      <div className="divider" />

      {/* Pipeline steps */}
      <div className={styles.pipeline}>
        {pipelineSteps.map((step) => (
          <div key={step.num} className={styles.step}>
            <div className={styles.stepNum} style={{ color: step.color, borderColor: step.color }}>
              {step.num}
            </div>
            <div className={styles.stepContent}>
              <h3 style={{ color: step.color }}>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="divider" />

      {/* PHM details */}
      <div className={styles.modelCard}>
        <h3>Personalized Helpfulness Model (PHM)</h3>
        <p>
          The scoring engine is a neural network trained to predict how individual raters
          evaluate notes — capturing the full diversity of human viewpoints.
        </p>
        <div className={styles.modelSpec}>
          <svg viewBox="0 0 560 160" className={styles.modelSvg} aria-label="Neural network architecture diagram">
            {/* Input nodes */}
            {[0,1,2].map(i => (
              <circle key={`in-${i}`} cx="60" cy={40 + i * 40} r="14" fill="#13151a" stroke="#4ea8de" strokeWidth="1.5" />
            ))}
            <text x="60" y="170" textAnchor="middle" fill="#5a6070" fontSize="10" fontFamily="Courier New">Input</text>
            <text x="60" y="180" textAnchor="middle" fill="#5a6070" fontSize="10" fontFamily="Courier New">1026-dim</text>

            {/* Hidden layer nodes */}
            {[0,1,2,3].map(i => (
              <circle key={`h-${i}`} cx="200" cy={20 + i * 36} r="12" fill="#13151a" stroke="#7b9ee4" strokeWidth="1.5" />
            ))}
            <text x="200" y="170" textAnchor="middle" fill="#5a6070" fontSize="10" fontFamily="Courier New">10 Layers</text>
            <text x="200" y="180" textAnchor="middle" fill="#5a6070" fontSize="10" fontFamily="Courier New">(hidden)</text>

            {/* Output nodes */}
            {[0,1,2].map(i => (
              <circle key={`out-${i}`} cx="360" cy={40 + i * 40} r="14" fill="#13151a" stroke="#52b788" strokeWidth="1.5" />
            ))}
            <text x="360" y="170" textAnchor="middle" fill="#5a6070" fontSize="10" fontFamily="Courier New">Output</text>
            <text x="360" y="180" textAnchor="middle" fill="#5a6070" fontSize="10" fontFamily="Courier New">3-class probs</text>

            {/* Connections: input to hidden */}
            {[0,1,2].map(i => [0,1,2,3].map(j => (
              <line key={`c-${i}-${j}`} x1="74" y1={40 + i * 40} x2="188" y2={20 + j * 36}
                    stroke="#252830" strokeWidth="1" opacity="0.6" />
            )))}
            {/* hidden to output */}
            {[0,1,2,3].map(i => [0,1,2].map(j => (
              <line key={`d-${i}-${j}`} x1="212" y1={20 + i * 36} x2="346" y2={40 + j * 40}
                    stroke="#252830" strokeWidth="1" opacity="0.6" />
            )))}

            {/* Labels on output */}
            <text x="390" y="44" fill="#52b788" fontSize="11" fontFamily="Courier New">Helpful</text>
            <text x="390" y="84" fill="#9aa0b0" fontSize="11" fontFamily="Courier New">Somewhat</text>
            <text x="390" y="124" fill="#e07070" fontSize="11" fontFamily="Courier New">Not helpful</text>

            {/* Input labels */}
            <text x="10" y="44" fill="#4ea8de" fontSize="10" fontFamily="Courier New">Post emb.</text>
            <text x="10" y="84" fill="#4ea8de" fontSize="10" fontFamily="Courier New">Note emb.</text>
            <text x="10" y="124" fill="#4ea8de" fontSize="10" fontFamily="Courier New">Rater emb.</text>

            {/* AUC badge */}
            <rect x="460" y="50" width="85" height="60" rx="6" fill="#13151a" stroke="#52b788" strokeWidth="1.5" />
            <text x="502" y="75" textAnchor="middle" fill="#52b788" fontSize="22" fontFamily="Courier New" fontWeight="700">0.85</text>
            <text x="502" y="92" textAnchor="middle" fill="#5a6070" fontSize="10" fontFamily="Courier New">AUC score</text>
            <text x="502" y="104" textAnchor="middle" fill="#5a6070" fontSize="10" fontFamily="Courier New">held-out test</text>
          </svg>
        </div>
        <div className="stat-grid" style={{ marginTop: '1rem' }}>
          <div className="stat-box">
            <div className="stat-number">512</div>
            <div className="stat-label">Post embedding dims</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">512</div>
            <div className="stat-label">Note embedding dims</div>
          </div>
          <div className="stat-box">
            <div className="stat-number amber">2</div>
            <div className="stat-label">Rater embedding dims</div>
          </div>
          <div className="stat-box">
            <div className="stat-number green">10⁻⁵</div>
            <div className="stat-label">Learning rate (Adam)</div>
          </div>
        </div>
      </div>

      <div className="card card-accent-amber" style={{ marginTop: '1rem' }}>
        <h3>Key Insight: Probabilistic vs. Greedy Sampling</h3>
        <p style={{ margin: 0 }}>
          Greedy sampling (always picking the top-predicted class) produced a ceiling at
          y=0.6 with MAE=0.16. Probabilistic sampling reduced MAE to 0.09 and produced
          better-calibrated predictions — crucial for accurately modeling diverse rater behavior.
        </p>
      </div>
    </section>
  )
}
