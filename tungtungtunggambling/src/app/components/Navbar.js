'use client';

import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <a href="/" className={styles.logo}>
        <img src='/Logo.png' width={60}/>
      </a>

      <ul className={styles.links}>
        <li><a href="#">Spiele</a></li>
        <li><input type='text' placeholder='Suchen...' className='border p-2 rounded'/></li>
        <li><a href="#">Support</a></li>
      </ul>

      <div className={styles.actions}>
        <button className={styles.btnOutline}>Anmelden</button>
        <button className={styles.btnSolid}>Registrieren</button>
      </div>
    </nav>
  );
}