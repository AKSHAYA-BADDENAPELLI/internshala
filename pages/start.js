import Header from "../components/Header";
import Footer from "../components/Footer";
import styles from "../styles/Start.module.css";

export default function Start() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <div className={styles.card}>
          <h1>Get Started</h1>
          <p>Begin your application — fast and simple.</p>
          <form className={styles.form} onSubmit={(e)=>{e.preventDefault(); alert('Form submitted (demo)')}}>
            <label>Full name<input required/></label>
            <label>Email<input type="email" required/></label>
            <label>ZIP<input required/></label>
            <button type="submit" className={styles.primary}>Start Application</button>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}
