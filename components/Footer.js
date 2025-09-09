import styles from "../styles/Footer.module.css";

export default function Footer(){ 
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>© {new Date().getFullYear()} Better Replica</div>
        <div className={styles.links}>
          <a href="/about-us">About</a>
          <a href="/mortgage-calculator">Calculator</a>
          <a href="/start">Start</a>
        </div>
      </div>
    </footer>
  )
}
