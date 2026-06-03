import { PurchasePanel } from "@/components/purchase-panel";
import { WaitlistForm } from "@/components/waitlist-form";
import styles from "./page.module.css";

const workflow = [
  {
    title: "See the launch plan before the noise.",
    copy: "Track what ships, who owns the next move, and where momentum is fading without drowning in dashboards.",
  },
  {
    title: "Turn interest into actual pipeline.",
    copy: "Capture serious buyers, route them into your CRM, and keep every signal in one place with a Postgres-backed intake flow.",
  },
  {
    title: "Collect payment the fast way.",
    copy: "Use Stripe Checkout for a hosted, production-safe payment step instead of building a fragile billing form from scratch.",
  },
];

const metrics = [
  { label: "Teams onboarded", value: "142" },
  { label: "Campaign lift", value: "+38%" },
  { label: "Time to first checkout", value: "3 min" },
];

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <header className={styles.topbar}>
          <div>
            <p className={styles.brand}>Pulse Studio</p>
            <p className={styles.brandSubline}>Launch systems for compact teams with real deadlines.</p>
          </div>
          <a className={styles.ghostLink} href="#purchase">
            View offer
          </a>
        </header>

        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>Visual thesis: cinematic focus, warm metal, forward motion.</p>
            <h1>Build a launch machine that feels expensive before you scale it.</h1>
            <p className={styles.lead}>
              Pulse Studio gives founders and lean product teams a premium front door, a clean payment handoff,
              and a conversion-ready intake flow in one deployable Next.js app.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryLink} href="#purchase">
                Buy the launch kit
              </a>
              <a className={styles.secondaryLink} href="#waitlist">
                Join the setup queue
              </a>
            </div>
          </div>

          <div className={styles.stage}>
            <div className={styles.stageShell}>
              <p className={styles.stageLabel}>Launch board</p>
              <div className={styles.stageRows}>
                <div>
                  <span>Readiness</span>
                  <strong>82%</strong>
                </div>
                <div>
                  <span>Lead quality</span>
                  <strong>High intent</strong>
                </div>
                <div>
                  <span>Payment state</span>
                  <strong>Stripe Checkout</strong>
                </div>
              </div>
              <div className={styles.stageWave} />
            </div>
          </div>
        </div>
      </section>

      <section className={styles.metricsSection}>
        {metrics.map((metric) => (
          <div key={metric.label} className={styles.metricItem}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </section>

      <section className={styles.storySection}>
        <div>
          <p className={styles.sectionLabel}>Support</p>
          <h2>One product surface, three jobs handled clearly.</h2>
        </div>
        <div className={styles.workflowList}>
          {workflow.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="purchase" className={styles.purchaseSection}>
        <div className={styles.purchaseIntro}>
          <p className={styles.sectionLabel}>Detail</p>
          <h2>The Launch Kit ships the app shell, checkout path, and setup guide in one sprint.</h2>
          <p>
            Use this starter as the base for a founder-led product, premium service page, or a campaign microsite that
            needs real conversion plumbing rather than placeholder buttons.
          </p>
        </div>
        <PurchasePanel />
      </section>

      <section id="waitlist" className={styles.waitlistSection}>
        <div className={styles.waitlistIntro}>
          <p className={styles.sectionLabel}>Final CTA</p>
          <h2>Want a database-backed onboarding queue from day one?</h2>
          <p>
            Drop your team details here. When `DATABASE_URL` is configured, submissions are written into Postgres using
            the included migration file.
          </p>
        </div>
        <WaitlistForm />
      </section>
    </main>
  );
}