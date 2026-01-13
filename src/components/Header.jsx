import styles from './Header.module.css';
import Navigation from './Navigation';

function Header() {
  return (
    <header className={styles.header}>
      <Navigation />
      <div className={styles.titleContainer}>
        <h1 className={styles.title}>SAMSKARA Premier League</h1>
        <p className={styles.subtitle}>Jan 2026</p>
      </div>
    </header>
  );
}

export default Header;
