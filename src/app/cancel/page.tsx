import Link from "next/link";
import styles from "../page.module.css";

export default function CancelPage() {
  return (
    <main className={styles.statePage}>
      <p className={styles.sectionLabel}>Checkout paused</p>
      <h1>No charge was made.</h1>
      <p className={styles.stateText}>
        The buyer left Stripe Checkout before finishing. They can return to the offer and try again any time.
      </p>
      <Link className={styles.secondaryLink} href="/#purchase">
        Return to the offer
      </Link>
    </main>
  );
}