import Navbar from './components/Navbar';
import AdBanner from './components/AdBanner';
import GamesGrid from './components/GamesGrid';
import styles from './page.module.css';

export const metadata = {
  title: 'Tung Tung Tung Gambling',
  description: 'Dein Online Casino in der Schweiz',
};

export default function Home() {
  return (
    <main className={styles.main}>
      <Navbar />
      <AdBanner />
      <GamesGrid />
      <footer className={styles.footer}>
        © 2026 Tung Tung Tung Gambling · <strong>18+</strong> · Glücksspiel kann süchtig machen.
        <br />
        Hilfe unter <u>sos-spielsucht.ch</u> · Lizenz: MGA/B2C/394/2017
      </footer>
    </main>
  );
}