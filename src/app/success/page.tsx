import Link from "next/link";
import styles from "../page.module.css";

export default function SuccessPage() {
  return (
    <main className={styles.statePage}>
      <p className={styles.sectionLabel}>Payment received</p>
      <h1>Checkout session created successfully.</h1>
      <p className={styles.stateText}>
        Stripe sent the buyer through the hosted checkout flow and returned them here after completion.
      </p>
      <Link className={styles.primaryLink} href="/">
        Back to home
      </Link>
    </main>
  );
}