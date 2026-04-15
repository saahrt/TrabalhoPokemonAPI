import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.logo}>
          <Link href="/">
            <h1>Nexus<span>Pokémon</span></h1>
          </Link>
        </div>
      </div>
    </header>
  );
}
