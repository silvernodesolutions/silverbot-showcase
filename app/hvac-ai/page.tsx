
import type { Metadata } from "next";
import styles from "./page.module.css";

const baseUrl = "https://showcase.silvernodesolutions.com";

const demoUrl =
  "https://typebot.co/silvernode-solutions-northline-hvac-roofing-trial-ev7mhcg";

const whatsappUrl =
  "https://wa.me/19547028976?text=Hello%20Silvernode%20Solutions%21%20I%20am%20interested%20in%20an%20AI%20automation%20solution%20for%20my%20HVAC%20or%20roofing%20business.";

export const metadata: Metadata = {
  title: {
    absolute: "HVAC & Roofing AI | Silvernode Solutions",
  },

  description:
    "Automate customer inquiries, lead qualification, estimate requests and appointment scheduling with Silvernode Solutions HVAC & Roofing AI.",

  alternates: {
    canonical: `${baseUrl}/hvac-ai`,
  },

  openGraph: {
    type: "website",
    title: "HVAC & Roofing AI — More Leads. Less Work. 24/7.",
    description:
      "Experience intelligent automation for HVAC and roofing businesses.",
    url: `${baseUrl}/hvac-ai`,
    siteName: "Silvernode Solutions",
    images: [
      {
        url: `${baseUrl}/hvac-ai.png`,
        width: 1200,
        height: 627,
        alt: "Silvernode Solutions HVAC & Roofing AI",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "HVAC & Roofing AI | Silvernode Solutions",
    description:
      "More leads. Less work. Intelligent business automation, 24/7.",
    images: [`${baseUrl}/hvac-ai.png`],
  },
};

const features = [
  "Smart Lead Qualification",
  "Instant Customer Support",
  "Estimate & Quote Requests",
  "Appointment Scheduling",
  "Inspection Bookings",
  "Customized for Your Business",
];

export default function HVACAIPage() {
  return (
    <main className={styles.wrapper}>
      <article className={styles.card}>

        {/* Header */}

        <header className={styles.header}>
          <p className={styles.eyebrow}>
            HVAC &amp; ROOFING AUTOMATION
          </p>

          <h1 className={styles.headline}>
            MORE LEADS.
            <br />
            LESS WORK.
            <br />
            <span>24/7.</span>
          </h1>

          <p className={styles.description}>
            Turn customer inquiries into qualified leads,
            estimate requests and scheduled appointments.
          </p>
        </header>

        {/* Features */}

        <section className={styles.features}>
          {features.map((feature) => (
            <div key={feature} className={styles.feature}>
              <span aria-hidden="true">✓</span>
              {feature}
            </div>
          ))}
        </section>

        {/* Call to action buttons */}

        <section className={styles.actions}>

          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.button} ${styles.demoButton}`}
          >
            <strong>▷ SEE IT IN ACTION</strong>

            <span>
              Try our interactive HVAC &amp; Roofing demo
            </span>

            <small>
              Northline HVAC &amp; Roofing — Demo Business
            </small>
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.button} ${styles.whatsappButton}`}
          >
            <strong>MESSAGE US ON WHATSAPP</strong>

            <span className={styles.phone}>
              +1 954 702 8976
            </span>

            <small>
              Get a solution for your business
            </small>
          </a>

        </section>

        {/* Footer */}

        <footer className={styles.footer}>
          <p className={styles.company}>
            SILVERNODE SOLUTIONS
          </p>

          <p className={styles.tagline}>
            AI &amp; Business Automation
          </p>

          <p className={styles.availability}>
            ◎ Available for HVAC &amp; Roofing Businesses Worldwide
          </p>
        </footer>

      </article>
    </main>
  );
}
