import styles from './Header.module.css';

export function HeaderComponent() {
  return (
    <header className={styles.header}>
      <h1 style={{ margin: 0 }}>Karacsonyi Ajandekok</h1>
    </header>
  );
}
