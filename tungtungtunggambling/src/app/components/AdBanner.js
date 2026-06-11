import styles from './AdBanner.module.css';

export default function AdBanner() {
  return (
    <div className={styles.banner}>
      <p className={styles.tag}>Willkommensbonus</p>
      <h1 className={styles.headline}>
        <em>Bis zu</em> 500 CHF + <em>200 Freispiele</em>
      </h1>
      <p className={styles.sub}>
        Nur für Neukunden · Mindesteinzahlung 20 CHF · AGB gelten
      </p>
      <button className={styles.cta}>Bonus sichern</button>
    </div>
  );
}