import SectionHeader from '../components/UI/SectionHeader.jsx'
import { agencyFees, externalSpend, pricingSummary } from '../data/strategy.js'
import styles from './PricingPage.module.css'

const fmt = (n) =>
  n.toLocaleString('fr-TN', { minimumFractionDigits: n % 1 !== 0 ? 1 : 0 }) + ' DT'

const agencyTotalAtMonth = (month) =>
  agencyFees.reduce((sum, f) => sum + (f.freeMonths && f.freeMonths >= month ? 0 : f.price), 0)

const launchPeriodAgencyTotal = agencyTotalAtMonth(2)
const freeLaunchItems = agencyFees.filter((f) => f.freeMonths)
const freeLaunchValue = freeLaunchItems.reduce((sum, f) => sum + f.price, 0)
const launchPeriodGrandTotal = launchPeriodAgencyTotal + pricingSummary.externalTotal

const month3AgencyTotal = agencyTotalAtMonth(3)
const month3GrandTotal = month3AgencyTotal + pricingSummary.externalTotal

export default function PricingPage() {
  return (
    <div className="page">
      {/* ── Agency fees ── */}
      <section className="section container">
        <SectionHeader
          tag="Investissement"
          title="Frais d'Agence — Redix Digital Solutions"
          subtitle="Prestation marketing complète : stratégie, contenu, gestion des réseaux sociaux et publicités."
        />

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Prestation</th>
                <th>Détails</th>
                <th className={styles.priceCol}>Prix / mois</th>
              </tr>
            </thead>
            <tbody>
              {agencyFees.map((row) => (
                <tr key={row.service}>
                  <td className={styles.serviceCell}>{row.service}</td>
                  <td className={styles.detailsCell}>{row.details}</td>
                  <td className={styles.priceCell}>
                    {row.free ? (
                      <span className={styles.freeTag}>Offert</span>
                    ) : row.freeMonths ? (
                      <div className={styles.priceWithPromo}>
                        <span className={styles.priceStrike}>{fmt(row.price)}</span>
                        <span className={styles.promoNote}>Gratuit {row.freeMonths} premiers mois</span>
                      </div>
                    ) : (
                      fmt(row.price)
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className={styles.totalRow}>
                <td colSpan={2} className={styles.totalLabel}>Total Frais d'Agence</td>
                <td className={styles.totalValue}>
                  <div className={styles.totalPromoWrap}>
                    <span className={styles.totalPromoOld}>{fmt(pricingSummary.agencyTotal)}</span>
                    <span className={styles.totalPromoNew}>{fmt(launchPeriodAgencyTotal)}</span>
                    <span className={styles.totalPromoLabel}>pendant les 2 premiers mois</span>
                  </div>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className={styles.downgradeNote}>
          <span className={styles.downgradeNoteIcon} aria-hidden="true">💡</span>
          <div>
            <p className={styles.downgradeNoteTitle}>Besoin de réduire le budget ?</p>
            <p className={styles.downgradeNoteText}>
              Il est possible de réduire la cadence à 2 publications par semaine (au lieu de 3 actuellement) pour diminuer le coût de création de contenu — mais cela se traduit mécaniquement par une stratégie moins performante : moins de portée, moins d'engagement et une croissance plus lente.
            </p>
          </div>
        </div>
      </section>

      {/* ── External spend ── */}
      <section className="section container">
        <SectionHeader
          tag="Dépenses Externes"
          title="Budgets Plateformes"
          subtitle="Montants payés directement à Meta / TikTok — hors frais d'agence. Taux : 1 $ = 3,5 DT."
        />
        <p className={styles.externalNote}>
          Ces montants s'appliquent lorsque Redix règle directement les plateformes publicitaires en votre nom. Si vous préférez rattacher votre propre carte bancaire au gestionnaire publicitaire, cette partie ne vous sera pas facturée par l'agence.
        </p>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Catégorie</th>
                <th>Détails</th>
                <th className={styles.priceCol}>Budget estimé</th>
              </tr>
            </thead>
            <tbody>
              {externalSpend.map((row) => (
                <tr key={row.category}>
                  <td className={styles.serviceCell}>{row.category}</td>
                  <td className={styles.detailsCell}>{row.details}</td>
                  <td className={styles.priceCell}>{fmt(row.amount)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className={styles.totalRow}>
                <td colSpan={2} className={styles.totalLabel}>Total Dépenses Externes</td>
                <td className={styles.totalValue}>{fmt(pricingSummary.externalTotal)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>

      {/* ── Summary ── */}
      <section className="section container">
        <SectionHeader
          tag="Récapitulatif"
          title="Investissement Mensuel Total"
        />

        <div className={styles.summaryCard}>
          <div className={styles.summaryRows}>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Frais d'Agence Redix</span>
              <span className={styles.summaryAmount}>
                <div className={styles.totalPromoWrap}>
                  <span className={styles.totalPromoOld}>{fmt(pricingSummary.agencyTotal)}</span>
                  <span className={styles.totalPromoNew}>{fmt(launchPeriodAgencyTotal)}</span>
                  <span className={styles.totalPromoLabel}>pendant les 2 premiers mois</span>
                </div>
              </span>
            </div>
            <div className={styles.summaryDivider} />
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Budgets Plateformes (Ads)</span>
              <span className={styles.summaryAmount}>{fmt(pricingSummary.externalTotal)}</span>
            </div>
            <div className={styles.summaryDivider} />
            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
              <span className={styles.summaryTotalLabel}>Montant Total Estimé</span>
              <span className={styles.summaryTotalAmount}>
                <div className={styles.totalPromoWrap}>
                  <span className={styles.totalPromoOld}>{fmt(pricingSummary.grandTotal)}</span>
                  <span className={styles.totalPromoNew}>{fmt(launchPeriodGrandTotal)}</span>
                  <span className={styles.totalPromoLabel}>pendant les 2 premiers mois</span>
                </div>
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* ── Launch Offer ── */}
      <section className="section container">
        <div className={styles.discountCard}>
          <div className={styles.discountIcon} aria-hidden="true">🎁</div>
          <div className={styles.discountContent}>
            <h2 className={styles.discountTitle}>Offre Spéciale de Lancement</h2>
            <p className={styles.discountDesc}>
              Pour démarrer sereinement et éviter un saut de prix trop brutal, {freeLaunchItems.length} prestations sont offertes au lancement — dont une prolongée un mois de plus pour une transition en douceur vers le tarif standard :
            </p>
            <ul className={styles.discountFreeList}>
              {freeLaunchItems.map((f) => (
                <li key={f.service} className={styles.discountFreeItem}>
                  <span className={styles.discountFreeCheck} aria-hidden="true">✓</span>
                  <span className={styles.discountFreeName}>{f.service}</span>
                  <span className={styles.discountFreeValue}>{fmt(f.price)} offert — {f.freeMonths} mois</span>
                </li>
              ))}
            </ul>
            <div className={styles.discountTimeline}>
              <div className={styles.discountTimelineRow}>
                <span>Mois 1 – 2</span>
                <strong>{fmt(launchPeriodGrandTotal)}</strong>
              </div>
              <div className={styles.discountTimelineRow}>
                <span>Mois 3</span>
                <strong>{fmt(month3GrandTotal)}</strong>
              </div>
              <div className={`${styles.discountTimelineRow} ${styles.discountTimelineFinal}`}>
                <span>Mois 4 et suivants</span>
                <strong>{fmt(pricingSummary.grandTotal)}</strong>
              </div>
            </div>
            <p className={styles.discountFooterNote}>
              Gestion de Compte & Stratégie et Google My Business, SEO Local & Page de Contact sont offerts 2 mois ; Gestion des Publicités reste offerte un mois supplémentaire. Résultat : un tarif qui monte progressivement (850 → {fmt(month3GrandTotal)} → {fmt(pricingSummary.grandTotal)} DT) plutôt qu'un saut brutal au tarif standard.
            </p>
          </div>
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="section container">
        <div className={styles.contactCard}>
          <div className={styles.contactHeader}>
            <div className={styles.contactBadge}>Redix Digital Solutions</div>
            <h2 className={styles.contactTitle}>Prêt à démarrer ?</h2>
            <p className={styles.contactSubtitle}>
              Contactez-nous via l'un des canaux ci-dessous pour lancer la collaboration.
            </p>
          </div>
          <div className={styles.contactGrid}>
            <a href="mailto:contact@redixdigitalsolutions.com" className={styles.contactItem}>
              <span className={styles.contactIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="M2 7l10 7 10-7"/>
                </svg>
              </span>
              <div>
                <span className={styles.contactLabel}>Email</span>
                <span className={styles.contactValue}>contact@redixdigitalsolutions.com</span>
              </div>
            </a>

            <a href="tel:+21627941416" className={styles.contactItem}>
              <span className={styles.contactIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81 19.79 19.79 0 01.06 2.18 2 2 0 012.02 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
              </span>
              <div>
                <span className={styles.contactLabel}>Téléphone</span>
                <span className={styles.contactValue}>+216 27 941 416</span>
              </div>
            </a>

            <a href="https://wa.me/21627941416" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
              <span className={styles.contactIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"/>
                </svg>
              </span>
              <div>
                <span className={styles.contactLabel}>WhatsApp</span>
                <span className={styles.contactValue}>+216 27 941 416</span>
              </div>
            </a>

            <a href="https://redixdigitalsolutions.com" target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
              <span className={styles.contactIcon}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M2 12h20M12 2a15.3 15.3 0 010 20M12 2a15.3 15.3 0 000 20"/>
                </svg>
              </span>
              <div>
                <span className={styles.contactLabel}>Site Web</span>
                <span className={styles.contactValue}>redixdigitalsolutions.com</span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
