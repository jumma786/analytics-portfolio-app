import styles from "./page.module.css";

const metrics = [
  { label: "Portfolio projects", value: "04" },
  { label: "Core tools", value: "SQL + Python + BI" },
  { label: "Focus", value: "Business insights" },
];

const skills = [
  "SQL",
  "Python",
  "Pandas",
  "Excel",
  "Power BI",
  "Tableau",
  "Data Cleaning",
  "Dashboarding",
  "Storytelling",
];

const projects = [
  {
    title: "Sales Performance Dashboard",
    problem: "Identify revenue trends, top product categories, and underperforming regions.",
    tools: "SQL, Excel, Power BI",
    insight: "Revenue growth was strong overall, but repeat purchases dropped in one region.",
  },
  {
    title: "Customer Churn Analysis",
    problem: "Understand which customer segments are most likely to leave and why.",
    tools: "Python, Pandas, Tableau",
    insight: "Higher churn clustered around short-tenure customers with low product usage.",
  },
  {
    title: "HR Analytics Report",
    problem: "Track attrition, department-level headcount, and workforce performance patterns.",
    tools: "Excel, SQL, Power BI",
    insight: "Attrition risk was highest in teams with longer overtime hours and fewer promotions.",
  },
];

const dashboardStats = [
  { label: "Revenue", value: "$428K", trend: "+18%" },
  { label: "Orders", value: "12.4K", trend: "+9%" },
  { label: "Churn", value: "6.8%", trend: "-2.1%" },
];

export default function HomePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <header className={styles.topbar}>
          <a className={styles.brand} href="#top" aria-label="Jumma Mohammad Teli portfolio home">
            Jumma Mohammad Teli
          </a>
          <nav className={styles.navLinks} aria-label="Portfolio navigation">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <div id="top" className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <h1>Data analyst portfolio for business-ready insights.</h1>
            <p className={styles.lead}>
              I turn raw data into clean dashboards, practical analysis, and clear recommendations using SQL, Python,
              Excel, and BI tools.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryLink} href="#projects">
                View projects
              </a>
              <a className={styles.secondaryLink} href="mailto:jummamohammad477@gmail.com">
                Contact me
              </a>
            </div>
          </div>

          <div className={styles.dashboardMockup} aria-label="Analytics dashboard preview">
            <div className={styles.mockupHeader}>
              <span>Analytics overview</span>
              <strong>Q4</strong>
            </div>
            <div className={styles.mockupStats}>
              {dashboardStats.map((stat) => (
                <div key={stat.label}>
                  <span>{stat.label}</span>
                  <strong>{stat.value}</strong>
                  <em>{stat.trend}</em>
                </div>
              ))}
            </div>
            <div className={styles.chartArea}>
              <div className={styles.barOne} />
              <div className={styles.barTwo} />
              <div className={styles.barThree} />
              <div className={styles.barFour} />
              <div className={styles.barFive} />
            </div>
            <div className={styles.insightStrip}>
              <span />
              <p>Repeat customers drove the strongest revenue lift.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.metricsSection} aria-label="Portfolio highlights">
        {metrics.map((metric) => (
          <div key={metric.label} className={styles.metricItem}>
            <span>{metric.label}</span>
            <strong>{metric.value}</strong>
          </div>
        ))}
      </section>

      <section className={styles.aboutSection}>
        <div>
          <p className={styles.sectionLabel}>About</p>
          <h2>I build analysis that connects data work to business decisions.</h2>
        </div>
        <p>
          My portfolio is organized around the full analytics workflow: understanding the business question, cleaning
          the data, exploring patterns, building dashboards, and communicating recommendations that a team can act on.
        </p>
      </section>

      <section id="skills" className={styles.skillsSection}>
        <div>
          <p className={styles.sectionLabel}>Skills</p>
          <h2>Tools and methods I use across analytics projects.</h2>
        </div>
        <div className={styles.skillGrid}>
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section id="projects" className={styles.projectsSection}>
        <div className={styles.sectionIntro}>
          <p className={styles.sectionLabel}>Projects</p>
          <h2>Featured case studies for GitHub, interviews, and dashboard reviews.</h2>
        </div>
        <div className={styles.projectGrid}>
          {projects.map((project) => (
            <article key={project.title} className={styles.projectCard}>
              <h3>{project.title}</h3>
              <dl>
                <div>
                  <dt>Business problem</dt>
                  <dd>{project.problem}</dd>
                </div>
                <div>
                  <dt>Tools</dt>
                  <dd>{project.tools}</dd>
                </div>
                <div>
                  <dt>Key insight</dt>
                  <dd>{project.insight}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.dashboardSection}>
        <div className={styles.dashboardNarrative}>
          <p className={styles.sectionLabel}>Dashboard Thinking</p>
          <h2>Every dashboard should answer a business question quickly.</h2>
          <p>
            I organize dashboards around KPI cards, trend analysis, segment comparison, and a final recommendation so
            stakeholders can move from numbers to decisions without guessing.
          </p>
        </div>
        <div className={styles.reportPanel}>
          <div className={styles.reportRow}>
            <span>Executive KPI summary</span>
            <strong>Ready</strong>
          </div>
          <div className={styles.reportRow}>
            <span>Trend and segment analysis</span>
            <strong>Ready</strong>
          </div>
          <div className={styles.reportRow}>
            <span>Recommendations</span>
            <strong>Clear</strong>
          </div>
        </div>
      </section>

      <section id="contact" className={styles.contactSection}>
        <div>
          <p className={styles.sectionLabel}>Contact</p>
          <h2>Let’s connect around data analysis, dashboards, and portfolio projects.</h2>
        </div>
        <div className={styles.contactLinks}>
          <a href="mailto:jummamohammad477@gmail.com">jummamohammad477@gmail.com</a>
          <a href="https://github.com/jumma786">github.com/jumma786</a>
          <a href="https://github.com/jumma786/analytics-portfolio-app">Portfolio repository</a>
        </div>
      </section>
    </main>
  );
}
