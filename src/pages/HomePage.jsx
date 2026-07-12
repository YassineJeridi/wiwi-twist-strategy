import { Link } from 'react-router-dom'
import Card from '../components/UI/Card.jsx'
import SectionHeader from '../components/UI/SectionHeader.jsx'
import { businessGoals, keyStats, parallelProjects, positioning } from '../data/strategy.js'
import styles from './HomePage.module.css'

export default function HomePage() {
  return (
    <div className="page">
      {/* ── Hero ── */}
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroMeta}>
          <span className={styles.badge}>Redix Digital Solutions</span>
          <span className={styles.badgeDivider}>·</span>
          <span className={styles.badge}>Juillet 2026</span>
        </div>
        <h1 className={styles.heroTitle}>
          Stratégie Digitale<br />
          <span className={styles.heroAccent}>Wiwi Twist</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Un plan complet pour transformer un démarrage exceptionnel (20–50 clients/jour, note 5★)
          en communauté digitale active et imposer Wiwi Twist comme la référence crêpes, gaufres et jus à Manouba.
        </p>
        <div className={styles.heroActions}>
          <Link to="/strategie" className={styles.btnPrimary}>Voir la stratégie</Link>
          <Link to="/tarification" className={styles.btnSecondary}>Tarification</Link>
        </div>
      </section>

      {/* ── Key stats ── */}
      <section className={styles.statsSection}>
        <div className="container">
          <p className={styles.statsLabel}>Point de départ — situation actuelle</p>
          <div className={styles.statsGrid}>
            {keyStats.map((s) => (
              <div key={s.label} className={styles.statItem}>
                <span className={styles.statValue}>{s.value}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Business Goals ── */}
      <section className="section container" style={{ marginTop: '64px' }}>
        <SectionHeader
          tag="Objectifs"
          title="Objectifs Commerciaux"
          subtitle="Les piliers de notre mission commune, articulés sur deux horizons temporels."
        />
        <div className={styles.goalsGrid}>
          <Card>
            <div className={styles.goalHeader}>
              <span className={styles.goalIcon}>🚀</span>
              <div>
                <h3 className={styles.goalTitle}>Court terme</h3>
                <span className={styles.goalPeriod}>3 mois</span>
              </div>
            </div>
            <ul className={styles.goalList}>
              {businessGoals.shortTerm.map((g) => (
                <li key={g} className={styles.goalItem}>
                  <span className={styles.goalDot} aria-hidden="true" />
                  {g}
                </li>
              ))}
            </ul>
          </Card>

          <Card>
            <div className={styles.goalHeader}>
              <span className={styles.goalIcon}>🏆</span>
              <div>
                <h3 className={styles.goalTitle}>Long terme</h3>
                <span className={styles.goalPeriod}>1 à 2 ans</span>
              </div>
            </div>
            <ul className={styles.goalList}>
              {businessGoals.longTerm.map((g) => (
                <li key={g} className={styles.goalItem}>
                  <span className={styles.goalDot} aria-hidden="true" />
                  {g}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* ── Parallel Projects ── */}
      <section className="section container">
        <SectionHeader
          tag="Projets parallèles"
          title="Deux chantiers fondamentaux"
          subtitle="Ces projets s'exécutent en parallèle de la stratégie marketing pour en garantir le succès — deux angles morts identifiés dans le formulaire client."
        />
        <div className={styles.projectsGrid}>
          {parallelProjects.map((p) => (
            <Card key={p.title} className={styles.projectCard}>
              <div className={styles.projectIcon} aria-hidden="true">
                {p.title.includes('Google') ? '📍' : '🎟️'}
              </div>
              <h3 className={styles.projectTitle}>{p.title}</h3>
              <p className={styles.projectDesc}>{p.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Positioning / UVP ── */}
      <section className="section container">
        <SectionHeader
          tag="Positionnement"
          title="Proposition de Valeur Unique"
        />
        <div className={styles.uvpCard}>
          <blockquote className={styles.uvpTagline}>{positioning.tagline}</blockquote>
          <p className={styles.uvpDescription}>{positioning.description}</p>
          <div className={styles.uvpDivider} />
          <p className={styles.uvpValue}>{positioning.uvp}</p>
          <div className={styles.uvpMeta}>
            <div className={styles.uvpMetaItem}>
              <span className={styles.uvpMetaLabel}>Ton de marque</span>
              <span className={styles.uvpMetaValue}>{positioning.brandTone}</span>
            </div>
            <div className={styles.uvpMetaItem}>
              <span className={styles.uvpMetaLabel}>Ligne éditoriale</span>
              <span className={styles.uvpMetaValue}>{positioning.restriction}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
