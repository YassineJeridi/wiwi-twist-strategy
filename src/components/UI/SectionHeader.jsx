import styles from './SectionHeader.module.css'

export default function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className={styles.header}>
      {tag && <span className={styles.tag}>{tag}</span>}
      <h2 className={styles.title}>{title}</h2>
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
    </div>
  )
}
