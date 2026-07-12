import Card from '../components/UI/Card.jsx'
import Badge from '../components/UI/Badge.jsx'
import SectionHeader from '../components/UI/SectionHeader.jsx'
import { swot, competitors, targetAudience, persona } from '../data/strategy.js'
import styles from './AnalysePage.module.css'

const colorMap = {
  success: { border: 'var(--color-success)', bg: 'var(--color-success-bg)', text: 'var(--color-success)' },
  warning: { border: 'var(--color-warning)', bg: 'var(--color-warning-bg)', text: 'var(--color-warning)' },
  accent:  { border: 'var(--color-accent)',  bg: 'var(--color-accent-bg)',  text: 'var(--color-accent)'  },
  danger:  { border: 'var(--color-danger)',  bg: 'var(--color-danger-bg)',  text: 'var(--color-danger)'  },
}

const platformColorMap = { Facebook: 'fb', Instagram: 'ig', TikTok: 'tiktok' }

export default function AnalysePage() {
  return (
    <div className="page">
      {/* ── SWOT ── */}
      <section className="section container">
        <SectionHeader
          tag="Analyse SWOT"
          title="Forces, Faiblesses, Opportunités, Menaces"
          subtitle="Diagnostic stratégique complet de la situation actuelle de Wiwi Twist."
        />
        <div className={styles.swotGrid}>
          {swot.map((item) => {
            const c = colorMap[item.color]
            return (
              <div
                key={item.category}
                className={styles.swotCard}
                style={{ '--swot-border': c.border, '--swot-bg': c.bg, '--swot-text': c.text }}
              >
                <div className={styles.swotHeader}>
                  <span className={styles.swotEmoji} aria-hidden="true">{item.emoji}</span>
                  <h3 className={styles.swotCategory}>{item.category}</h3>
                </div>
                <ul className={styles.swotList}>
                  {item.items.map((point) => (
                    <li key={point} className={styles.swotItem}>
                      <span className={styles.swotBullet} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      {/* ── Competitor Analysis ── */}
      <section className="section container">
        <SectionHeader
          tag="Étude de marché"
          title="Analyse Concurrentielle"
          subtitle="Le secteur crêpes / gaufres / jus à Manouba est encore peu structuré digitalement — une fenêtre rare pour s'imposer vite comme référence."
        />
        <div className={styles.competitorLayout}>
          <Card className={styles.competitorCard}>
            <h3 className={styles.competitorTitle}>Paysage concurrentiel</h3>
            <ul className={styles.competitorList}>
              {competitors.map((name) => (
                <li key={name} className={styles.competitorItem}>
                  <span className={styles.competitorDot} aria-hidden="true" />
                  <span>{name}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card className={styles.competitorAdvantage}>
            <h3 className={styles.competitorTitle}>Notre différenciation</h3>
            <div className={styles.advantageList}>
              <div className={styles.advantageItem}>
                <span className={styles.advantageIcon}>✓</span>
                <div>
                  <strong>Qualité de préparation</strong>
                  <p>Un style de préparation soigné, cité par le client lui-même comme sa principale valeur ajoutée.</p>
                </div>
              </div>
              <div className={styles.advantageItem}>
                <span className={styles.advantageIcon}>✓</span>
                <div>
                  <strong>Prix plus accessibles</strong>
                  <p>Des tarifs déjà positionnés en dessous de la concurrence locale à Manouba.</p>
                </div>
              </div>
              <div className={styles.advantageItem}>
                <span className={styles.advantageIcon}>✓</span>
                <div>
                  <strong>Offre 3-en-1</strong>
                  <p>Crêpes sucrées/salées, gaufres et jus/smoothies/cocktails sous un même toit — une combinaison rare à Manouba.</p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* ── Target Audience ── */}
      <section className="section container">
        <SectionHeader
          tag="Cible"
          title="Audience Cible"
          subtitle="Portrait démographique et comportemental de l'acheteur type."
        />
        <div className={styles.audienceGrid}>
          <Card>
            <h3 className={styles.audienceSubtitle}>Démographie & Comportement</h3>
            <p className={styles.audienceText}>{targetAudience.demographics}</p>
            <p className={styles.audienceText} style={{ marginTop: 12 }}>{targetAudience.behavior}</p>
          </Card>
          <Card>
            <h3 className={styles.audienceSubtitle}>Centres d'intérêt</h3>
            <ul className={styles.audienceInterests}>
              {targetAudience.interests.map((interest) => (
                <li key={interest} className={styles.audienceInterestItem}>
                  <span aria-hidden="true">🧇</span>
                  <span>{interest}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      {/* ── Buyer Persona ── */}
      <section className="section container">
        <SectionHeader
          tag="Buyer Persona"
          title="Profil Principal"
        />
        <div className={styles.personaCard}>
          <div className={styles.personaTop}>
            <div className={styles.personaAvatar} aria-hidden="true">👨‍👩‍👧</div>
            <div>
              <h3 className={styles.personaName}>{persona.name}</h3>
              <div className={styles.personaTags}>
                <Badge color="default">{persona.age}</Badge>
                <Badge color="default">{persona.location}</Badge>
                {persona.platforms.map((p) => (
                  <Badge key={p} color={platformColorMap[p] || 'default'}>{p}</Badge>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.personaDivider} />
          <p className={styles.personaDescription}>{persona.description}</p>
          <div className={styles.personaBehavior}>
            <h4 className={styles.personaBehaviorTitle}>Comportement d'achat</h4>
            <ul className={styles.personaBehaviorList}>
              {persona.behavior.map((b) => (
                <li key={b} className={styles.personaBehaviorItem}>
                  <span className={styles.personaBullet} aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
