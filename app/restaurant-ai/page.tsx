
import type { Metadata } from 'next';
import styles from './restaurant-ai.module.css';

const baseUrl = 'https://showcase.silvernodesolutions.com';
const url = `${baseUrl}/restaurant-ai`;
const image = `${url}/opengraph-image?v=2`;

const title = 'More Orders. Less Work. 24/7. | Silvernode Solutions';

const description =
  'Turn your restaurant’s WhatsApp into an intelligent ordering assistant. Try our interactive demo. Available worldwide.';

// SEO AND SOCIAL MEDIA PREVIEW METADATA

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),

  title: { absolute: title },

  description,

  alternates: {
    canonical: url,
  },

  openGraph: {
    type: 'website',
    url,
    title: 'More Orders. Less Work. 24/7.',
    description:
      'Your WhatsApp. Your Restaurant. Automated. Experience our interactive restaurant AI demo.',
    siteName: 'Silvernode Solutions',
    locale: 'en_US',

    images: [
      {
        url: image,
        width: 1200,
        height: 627,
        alt: 'Restaurant AI — More Orders. Less Work. 24/7. | Silvernode Solutions',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'More Orders. Less Work. 24/7.',
    description:
      'Your WhatsApp. Your Restaurant. Automated.',
    images: [image],
  },
};

// RESTAURANT AUTOMATION FEATURES

const features = [
  ['menu', 'Digital Menus & Prices'],
  ['chat', 'Instant Customer Support'],
  ['bike', 'Delivery & Pickup Orders'],
  ['language', 'Multilingual Support'],
  ['sparkles', 'Smart Recommendations'],
  ['settings', 'Customized for Your Restaurant'],
] as const;

// SVG ICON PATHS

const paths = {
  menu: 'M3 2v7a3 3 0 0 0 6 0V2 M6 2v20 M21 2c-4 2-5 6-5 11h5 M21 2v20',

  chat: 'M20 11a8 8 0 0 1-8 8H4l2-4a8 8 0 1 1 14-4Z M8 9h8 M8 13h5',

  bike: 'M8 17a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M24 17a4 4 0 1 1-8 0 4 4 0 0 1 8 0 M4 17l6-10 5 10H4 M15 17l4-12h-4 M8 7h4',

  language: 'M2 5h12 M8 2v3 M5 5c0 5 4 9 8 11 M11 5c0 5-4 9-9 12 M14 22l4-10 4 10 M16 18h4',

  sparkles: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z M20 2v4M18 4h4',

  settings: 'M12 2l9 5v10l-9 5-9-5V7Z M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',

  play: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M10 8l6 4-6 4Z',

  globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0 M2 12h20 M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
};

// ICON COMPONENT

function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      className={styles.icon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}

// RESTAURANT AI LANDING PAGE

export default function RestaurantAIPage() {
  return (
    <main className={styles.wrapper}>
      <article className={styles.card}>

        {/* HEADER */}

        <header>
          <p className={styles.eyebrow}>
            RESTAURANT WHATSAPP AUTOMATION
          </p>

          <h1 className={styles.headline}>
            <span>MORE ORDERS.</span>
            <span>LESS WORK.</span>
            <span className={styles.accent}>24/7.</span>
          </h1>

          <p className={styles.description}>
            Turn your WhatsApp into an intelligent restaurant
            ordering assistant.
          </p>
        </header>

        <hr className={styles.divider} />

        {/* FEATURES */}

        <ul
          className={styles.features}
          aria-label="Restaurant automation features"
        >
          {features.map(([icon, label]) => (
            <li key={icon}>
              <Icon name={icon} />
              {label}
            </li>
          ))}
        </ul>

        <hr className={styles.divider} />

        {/* CALL TO ACTION BUTTONS */}

        <section
          className={styles.actions}
          aria-label="Try our demo or contact us"
        >

          {/* TYPEBOT DEMO */}

          <a
            className={`${styles.cta} ${styles.demo}`}
            href="https://typebot.co/silvernode-solutions-salo-salo-kitchen-trial-ujpx41a"
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <Icon name="play" /> SEE IT IN ACTION
            </strong>

            <span>
              Try our interactive restaurant demo
            </span>

            <small>
              🇵🇭 Philippines Edition
            </small>
          </a>

          {/* WHATSAPP CONTACT */}

          <a
            className={`${styles.cta} ${styles.whatsapp}`}
            href="https://wa.me/19547028976?text=Hello%20Silvernode%20Solutions%21%20I%20am%20interested%20in%20WhatsApp%20automation%20for%20my%20restaurant."
            target="_blank"
            rel="noopener noreferrer"
          >
            <strong>
              <Icon name="chat" /> MESSAGE US ON WHATSAPP
            </strong>

            <b className={styles.phone}>
              +1 954 702 8976
            </b>

            <span>
              Get a solution for your restaurant
            </span>
          </a>

        </section>

        <hr className={styles.divider} />

        {/* COMPANY BRANDING */}

        <footer className={styles.brand}>
          <p className={styles.brandName}>
            SILVERNODE SOLUTIONS
          </p>

          <p className={styles.brandDescription}>
            AI &amp; Business Automation
          </p>

          <p className={styles.availability}>
            <Icon name="globe" />
            Available for Restaurants Worldwide
          </p>
        </footer>

      </article>
    </main>
  );
}
