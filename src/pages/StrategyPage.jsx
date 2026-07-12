import Badge from '../components/UI/Badge.jsx'
import Card from '../components/UI/Card.jsx'
import SectionHeader from '../components/UI/SectionHeader.jsx'
import {
  marketingGoals,
  contentTypes,
  seoActions,
  conversionStrategy,
} from '../data/strategy.js'
import styles from './StrategyPage.module.css'

const rawVideoModules = import.meta.glob('../assets/videos/*.mp4', { eager: true, query: '?url', import: 'default' })
const videoUrls = Object.entries(rawVideoModules)
  .sort(([a], [b]) => {
    const n = (s) => parseInt(s.match(/(\d+)/)?.[1] ?? '0')
    return n(a) - n(b)
  })
  .map(([, url]) => url)

const rawImageModules = import.meta.glob('../assets/images/*', { eager: true, query: '?url', import: 'default' })
const imageUrls = Object.entries(rawImageModules)
  .sort(([a], [b]) => {
    const n = (s) => parseInt(s.match(/(\d+)/)?.[1] ?? '0')
    return n(a) - n(b)
  })
  .map(([, url]) => url)

const typeStyle = {
  'Carrousel': 'primary',
  'Post Image': 'accent',
  'Reel / TikTok': 'reel',
  'Motion Reel': 'motion',
  'Stories': 'story',
}

const reportingCards = [
  {
    icon: '📊',
    title: 'Reporting Social Media',
    subtitle: 'Croissance organique — mensuel',
    items: [
      'Portée totale (Reach) des publications',
      'Nombre de vues et impressions',
      'Commentaires générés',
      'Likes et réactions',
      "Évolution des avis Google My Business",
      "Évolution globale de l'engagement",
    ],
  },
  {
    icon: '💸',
    title: 'Reporting Publicitaire',
    subtitle: 'Ads Insight Report — mensuel',
    items: [
      'Le Budget : Dépenses réelles et allocation, avec recommandation d\'ajustement selon les résultats.',
      'Votre Cible : Analyse démographique de l\'audience captée (âge, quartier, intérêts).',
      'L\'Impact : Volume total de trafic généré vers la boutique et les réseaux.',
      'Les Campagnes : Analyse spécifique de chaque campagne active (notoriété, retargeting).',
      'La Rentabilité : Analyse du coût par résultat et efficacité globale (ROI).',
      'Les Meilleurs Visuels : Top 3 des publicités les plus performantes du mois.',
    ],
  },
]

const adsPoints = [
  'Lancement structuré dès le premier mois depuis le Gestionnaire de Publicités Meta — pas de bouton "Booster", configuration professionnelle dès le départ',
  'Ciblage progressif : notoriété prioritaire sur Manouba, puis extension vers le Grand Tunis à mesure que la marque grandit',
  'Tests A/B sur les formats (Reels de préparation vs carrousels menu) pour identifier ce qui convertit le mieux, avec possibilité d\'augmenter le budget selon les résultats',
]

const socialPoints = [
  { platform: 'Instagram', handle: '@wiwitwist.manouba (à créer)', action: 'Publications régulières aux heures de pointe (18h–19h), synchronisées avec Facebook' },
  { platform: 'Facebook', handle: 'Wiwi Twist (à créer)', action: 'Diffusion synchronisée avec Instagram' },
  { platform: 'TikTok', handle: '@wiwitwist (à créer)', action: 'Contenu face-cam avec le gérant — format phare pour capter l\'audience étudiante de Manouba' },
]

export default function StrategyPage() {
  return (
    <div className="page">
      {/* ── Marketing Goals ── */}
      <section className="section container">
        <SectionHeader
          tag="Stratégie Marketing"
          title="Objectifs Marketing"
          subtitle="Les deux moteurs de la stratégie : transformer l'audience en communauté, puis en acheteurs."
        />
        <div className={styles.goalsList}>
          {marketingGoals.map((goal, i) => (
            <div key={i} className={styles.goalRow}>
              <span className={styles.goalNum}>0{i + 1}</span>
              <p className={styles.goalText}>{goal}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Content Strategy ── */}
      <section className="section container">
        <SectionHeader
          tag="Contenu"
          title="Stratégie de Contenu"
          subtitle="Tableau des types de contenus prévus, chacun avec un objectif précis."
        />
        <div className={styles.contentTable}>
          <div className={styles.contentTableHeader}>
            <span>Type</span>
            <span>Objectif</span>
          </div>
          {contentTypes.map((row, i) => (
            <div key={i} className={styles.contentRow}>
              <div className={styles.contentType}>
                <Badge color={typeStyle[row.type] || 'default'}>{row.type}</Badge>
              </div>
              <p className={styles.contentObjective}>{row.objective}</p>
            </div>
          ))}
        </div>
        <div className={styles.contentNote}>
          <span className={styles.contentNoteIcon}>ℹ️</span>
          <p className={styles.contentNoteText}>
            Les <strong>Stories</strong> seront publiées par Redix Digital Solutions dans le cadre de notre gestion des réseaux sociaux. Vous restez libres de publier vos propres stories en complément, à condition d'en informer Redix Digital Solutions au préalable afin de garantir la cohérence éditoriale et visuelle de la marque.
          </p>
        </div>
      </section>

      {/* ── Content Examples ── */}
      <section className="section container">
        <SectionHeader
          tag="Exemples de Contenu"
          title="Aperçu de Notre Création Vidéo"
          subtitle="Ces vidéos illustrent le style et la qualité des Reels & TikToks que nous créerons pour Wiwi Twist."
        />
        {videoUrls.length > 0 ? (
          <div className={styles.videoGrid}>
            {videoUrls.map((url, i) => (
              <div key={i} className={styles.videoItem}>
                <video
                  src={url}
                  controls
                  muted
                  playsInline
                  preload="metadata"
                  className={styles.video}
                />
                <span className={styles.videoLabel}>Exemple {i + 1}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.contentNote}>
            <span className={styles.contentNoteIcon}>🎬</span>
            <p className={styles.contentNoteText}>
              Wiwi Twist a ouvert il y a seulement 4 semaines — aucun contenu vidéo professionnel n'existe encore. La séance shooting professionnelle (voir plus bas) sera le point de départ de cette bibliothèque de Reels & TikToks.
            </p>
          </div>
        )}
      </section>

      {/* ── Image Examples ── */}
      <section className="section container">
        <SectionHeader
          tag="Exemples de Carrousels"
          title="Aperçu de Notre Création Visuelle"
          subtitle="Ces visuels illustrent le style et la qualité des carrousels & posts que nous créerons pour Wiwi Twist."
        />
        {imageUrls.length > 0 ? (
          <div className={styles.imageGrid}>
            {imageUrls.map((url, i) => (
              <div key={i} className={styles.imageItem}>
                <img src={url} alt={`Exemple carrousel ${i + 1}`} className={styles.image} loading="lazy" />
                <span className={styles.videoLabel}>Exemple {i + 1}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className={styles.contentNote}>
            <span className={styles.contentNoteIcon}>🖼️</span>
            <p className={styles.contentNoteText}>
              De la même manière, aucune photo produit professionnelle n'existe encore. Les premiers visuels seront capturés lors de la séance shooting professionnelle, directement en boutique à Manouba.
            </p>
          </div>
        )}
      </section>

      {/* ── Social Media ── */}
      <section className="section container">
        <SectionHeader
          tag="Réseaux Sociaux"
          title="Stratégie Social Media"
          subtitle="Création et lancement coordonné des trois comptes clés, actuellement inexistants, avec publication synchronisée."
        />
        <div className={styles.socialGrid}>
          {socialPoints.map((s) => (
            <Card key={s.platform} className={styles.socialCard}>
              <div className={styles.socialPlatform}>
                <Badge color={s.platform === 'Instagram' ? 'ig' : s.platform === 'Facebook' ? 'fb' : 'tiktok'}>
                  {s.platform}
                </Badge>
                <span className={styles.socialHandle}>{s.handle}</span>
              </div>
              <p className={styles.socialAction}>{s.action}</p>
            </Card>
          ))}
        </div>
        <div className={styles.alertNote}>
          <span className={styles.alertNoteIcon}>⚠️</span>
          <div>
            <p className={styles.alertNoteTitle}>Priorité n°1 — Création des comptes avant tout lancement publicitaire</p>
            <p className={styles.alertNoteText}>
              Aucun compte Instagram, Facebook ou TikTok n'existe à ce jour pour Wiwi Twist. La toute première étape de la collaboration sera de créer et configurer ces trois comptes (ainsi que la fiche Google My Business), condition indispensable avant de pouvoir lancer la moindre campagne publicitaire.
            </p>
          </div>
        </div>
      </section>

      {/* ── SEO / SMO ── */}
      <section className="section container">
        <SectionHeader
          tag="SEO / SMO"
          title="Optimisation des Réseaux Sociaux"
          subtitle="Le référencement ne se limite pas au site web — chaque profil et chaque publication sera optimisé."
        />
        <div className={styles.seoList}>
          {seoActions.map((action, i) => (
            <div key={i} className={styles.seoRow}>
              <span className={styles.seoIcon} aria-hidden="true">🔍</span>
              <p className={styles.seoText}>{action}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Paid Ads ── */}
      <section className="section container">
        <SectionHeader
          tag="Publicité Payante"
          title="Stratégie Ads Payantes"
          subtitle="Un premier lancement structuré dès le départ — pas de bouton Booster, une vraie campagne de notoriété et de conversion."
        />
        <div className={styles.adsList}>
          {adsPoints.map((point, i) => (
            <div key={i} className={styles.adsRow}>
              <span className={styles.adsCheck} aria-hidden="true">✓</span>
              <p className={styles.adsText}>{point}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Conversion Strategy ── */}
      <section className="section container">
        <SectionHeader
          tag="Acquisition · Conversion · Rétention"
          title="Cycle Client Complet"
          subtitle="Un système en 3 phases pour transformer un inconnu en acheteur fidèle."
        />
        <div className={styles.conversionGrid}>
          {conversionStrategy.map((phase, i) => (
            <Card key={phase.phase} className={styles.conversionCard}>
              <div className={styles.conversionStep}>
                <span className={styles.conversionNum}>0{i + 1}</span>
                <h3 className={styles.conversionPhase}>{phase.phase}</h3>
              </div>
              <p className={styles.conversionDetail}>{phase.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── Reporting ── */}
      <section className="section container">
        <SectionHeader
          tag="Transparence"
          title="Reporting Mensuel"
          subtitle="Deux rapports distincts chaque mois pour un suivi complet de la performance organique et payante."
        />
        <div className={styles.reportingGrid}>
          {reportingCards.map((card) => (
            <Card key={card.title} className={styles.reportingCard}>
              <div className={styles.reportingHeader}>
                <span className={styles.reportingIcon}>{card.icon}</span>
                <div>
                  <h3 className={styles.reportingTitle}>{card.title}</h3>
                  <span className={styles.reportingSubtitle}>{card.subtitle}</span>
                </div>
              </div>
              <ul className={styles.reportingList}>
                {card.items.map((item) => (
                  <li key={item} className={styles.reportingItem}>
                    <span className={styles.reportingDot} aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>
      {/* ── Product Shooting ── */}
      <section className="section container">
        <SectionHeader
          tag="Séance Photo & Vidéo Professionnelle"
          title="Nous Venons Filmer Directement en Boutique"
          subtitle="Un service professionnel en option pour élever la qualité du contenu dès le premier mois — 100 DT / mois, sans logistique d'envoi."
        />
        <div className={styles.shootingWrapper}>
          <div className={styles.shootingIntro}>
            <p className={styles.shootingText}>
              Contrairement à une marque e-commerce, Wiwi Twist est un point de vente physique à Manouba — pas besoin d'expédier le moindre produit. Pour <strong>100 DT / mois</strong>, notre équipe se déplace directement en boutique pour filmer les crêpes, gaufres, jus et cocktails <strong>fraîchement préparés</strong>, dans des conditions réelles. Une séance professionnelle complète, pour un contenu authentique et immédiatement exploitable.
            </p>
          </div>

          <div className={styles.shootingGrid}>
            <Card className={styles.shootingCard}>
              <div className={styles.shootingCardIcon}>🎬</div>
              <h3 className={styles.shootingCardTitle}>Session de Tournage Mensuelle en Boutique</h3>
              <p className={styles.shootingCardText}>
                Chaque mois, notre équipe se rend à Manouba pour filmer une session complète : dressage des crêpes et gaufres, versement des jus et cocktails, coulis de chocolat en gros plan. De quoi alimenter l'ensemble des <strong>Reels / TikToks du mois</strong> avec un contenu 100% authentique tourné sur place.
              </p>
              <div className={styles.shootingBadge}>100 DT / mois</div>
            </Card>

            <Card className={styles.shootingCard}>
              <div className={styles.shootingCardIcon}>🖼️</div>
              <h3 className={styles.shootingCardTitle}>Photos Produits pour les Carrousels</h3>
              <p className={styles.shootingCardText}>
                En complément du tournage vidéo, nous réalisons également une série de photos produits en lumière naturelle pour alimenter les carrousels, posts et visuels publicitaires du mois — sans besoin d'envoi ni de logistique supplémentaire.
              </p>
              <div className={styles.shootingBadge}>Inclus dans la séance ✓</div>
            </Card>
          </div>

          <div className={styles.shootingNote}>
            <span className={styles.shootingNoteIcon}>📍</span>
            <p className={styles.shootingNoteText}>
              <strong>Comment ça marche ?</strong> Notre équipe se rend directement dans votre boutique à Manouba, selon un calendrier convenu à l'avance. Aucun envoi de produit n'est nécessaire — tout le tournage se fait sur place, dans des conditions réelles de préparation.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
