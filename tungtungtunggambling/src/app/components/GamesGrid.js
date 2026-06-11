'use client';

import { useState } from 'react';
import styles from './GamesGrid.module.css';

const GAMES = [
  { id: 1, name: 'Coinflip',    emoji: '🪙', provider: 'Pragmatic Play', rtp: '96.5%', badge: 'hot',  theme: 'slots'    }
];

function GameCard({ game }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={styles.card}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className={`${styles.thumb} ${styles[game.theme]}`}>
        <span>{game.emoji}</span>
        {hovered && (
          <div className={styles.overlay}>
            <button className={styles.playBtn}>Spielen</button>
          </div>
        )}
        {game.badge === 'hot' && <span className={styles.badgeHot}>🔥 Hot</span>}
        {game.badge === 'new' && <span className={styles.badgeNew}>Neu</span>}
      </div>
      <div className={styles.info}>
        <p className={styles.name}>{game.name}</p>
        <div className={styles.meta}>
          <span>{game.provider}</span>
          <span className={styles.rtp}>RTP {game.rtp}</span>
        </div>
      </div>
    </div>
  );
}

export default function GamesGrid() {
  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2>Beliebte Spiele</h2>
        <span className={styles.sectionTag}>Jetzt spielen</span>
        <div className={styles.line} />
      </div>
      <div className={styles.grid}>
        {GAMES.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    </section>
  );
}