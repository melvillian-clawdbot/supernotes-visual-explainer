import styles from './ProgressNav.module.css'

export default function ProgressNav({ sections, activeSection }) {
  const handleClick = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={styles.nav} aria-label="Section navigation">
      {sections.map(({ id, label }) => (
        <button
          key={id}
          className={`${styles.dot} ${activeSection === id ? styles.active : ''}`}
          onClick={() => handleClick(id)}
          aria-label={`Go to ${label}`}
          title={label}
        >
          <span className={styles.tooltip}>{label}</span>
        </button>
      ))}
    </nav>
  )
}
