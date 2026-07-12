import Badge from '../components/UI/Badge.jsx'
import SectionHeader from '../components/UI/SectionHeader.jsx'
import { timeline, sponsoring } from '../data/strategy.js'
import styles from './TimelinePage.module.css'

const typeStyle = { Carrousel: 'primary', Reel: 'reel' }
const platformStyle = { IG: 'ig', TikTok: 'tiktok', FB: 'fb' }

const timeIcon = (time) => (time === '18:00' ? '🌆' : '🌙')

export default function TimelinePage() {
  return (
    <div className="page">
      {/* ── Calendar ── */}
      <section className="section container">
        <SectionHeader
          tag="Plan d'exécution"
          title="Calendrier des 4 Premières Semaines"
          subtitle="La programmation exacte du premier mois d'activité sociale sur les trois plateformes."
        />

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Semaines</th>
                <th>Jour</th>
                <th>Type</th>
                <th>Plateformes</th>
                <th>Heure</th>
                <th>Objectif</th>
              </tr>
            </thead>
            <tbody>
              {timeline.map((row, i) => {
                const isWeek2 = parseInt(row.weeks, 10) % 2 === 0
                const isFirstOfGroup = i === 0 || timeline[i - 1].weeks !== row.weeks
                const groupSize = timeline.filter((r) => r.weeks === row.weeks).length
                return (
                  <tr
                    key={i}
                    className={`${isWeek2 ? styles.rowWeek2 : styles.rowWeek1} ${isFirstOfGroup ? styles.groupStart : ''}`}
                  >
                    {isFirstOfGroup ? (
                      <td rowSpan={groupSize} className={styles.weeksCell}>
                        <span className={styles.weeksBadge}>Sem. {row.weeks}</span>
                      </td>
                    ) : null}
                    <td className={styles.dayCell}>{row.day}</td>
                    <td>
                      <Badge color={typeStyle[row.type] || 'default'}>{row.type}</Badge>
                    </td>
                    <td>
                      <div className={styles.platforms}>
                        {row.platforms.map((p) => (
                          <Badge key={p} color={platformStyle[p] || 'default'}>{p}</Badge>
                        ))}
                      </div>
                    </td>
                    <td className={styles.timeCell}>
                      <span>{timeIcon(row.time)}</span>
                      <span>{row.time}</span>
                    </td>
                    <td className={styles.objectiveCell}>{row.objective}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className={styles.legend}>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: 'var(--color-primary)' }} />
            <span>Semaines 1 & 3</span>
          </div>
          <div className={styles.legendItem}>
            <span className={styles.legendDot} style={{ background: 'var(--color-accent)' }} />
            <span>Semaines 2 & 4</span>
          </div>
          <div className={styles.legendItem}><span>🌆</span><span>18:00 — ouverture de soirée</span></div>
          <div className={styles.legendItem}><span>🌙</span><span>19:00 — pic de fréquentation</span></div>
        </div>
      </section>

      {/* ── Sponsoring Budget ── */}
      <section className="section container">
        <SectionHeader
          tag="Budget"
          title="Répartition Initiale du Sponsoring"
          subtitle="Deux campagnes complémentaires pour couvrir l'acquisition et le reciblage."
        />

        <div className={styles.sponsoringGrid}>
          {sponsoring.map((s, i) => (
            <div key={i} className={styles.sponsoringCard}>
              <div className={styles.sponsoringHeader}>
                <h3 className={styles.sponsoringType}>{s.type}</h3>
                <span className={styles.sponsoringBudget}>{s.budget}</span>
              </div>
              <div className={styles.sponsoringMeta}>
                <div className={styles.sponsoringMetaItem}>
                  <span className={styles.sponsoringMetaLabel}>Répartition</span>
                  <span className={styles.sponsoringMetaValue}>{s.repartition}</span>
                </div>
                <div className={styles.sponsoringMetaItem}>
                  <span className={styles.sponsoringMetaLabel}>Lancement</span>
                  <span className={styles.sponsoringMetaValue}>{s.launch}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.sponsoringTotal}>
          <span className={styles.sponsoringTotalLabel}>Budget total / mois</span>
          <span className={styles.sponsoringTotalValue}>100 $ (350 DT)</span>
        </div>
      </section>
    </div>
  )
}
