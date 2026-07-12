import styles from './Card.module.css'

export default function Card({ children, className = '', variant = 'default' }) {
  return (
    <div className={`${styles.card} ${styles[variant]} ${className}`}>
      {children}
    </div>
  )
}
