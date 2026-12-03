import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();

  const tagline = translate({
    id: 'homepage.tagline',
    message: 'el camino de regreso nos une',
  });

  const description = translate({
    id: 'homepage.description',
    message:
      'Tecnología, comunidad y territorio para un futuro más seguro frente a los incendios forestales.',
  });

  const buttonLabel = translate({
    id: 'homepage.button',
    message: 'Quiero saber más... 🧑‍🚒',
  });

  const blogLabel = translate({
    id: 'homepage.blogButton',
    message: 'Explorar el blog 📖',
  });

  const heroImage = useBaseUrl('/img/nande-hero.png');

  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <Heading as="h1" className={styles.heroTitle}>
              {siteConfig.title}
            </Heading>

            <p className={styles.heroSubtitle}>{tagline}</p>

            <p className={styles.heroDescription}>{description}</p>

            <div className={styles.buttons}>
              <Link
                className={clsx('button button--lg', styles.buttonPrimary)}
                to="/docs/intro"
              >
                {buttonLabel}
              </Link>

              <Link
                className={clsx('button button--lg', styles.buttonSecondary)}
                to="/blog"
              >
                {blogLabel}
              </Link>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <img
            src={heroImage}
            alt=""
          />
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();

  return (
    <Layout>
      <HomepageHeader />
      <main>
        <section className={styles.valuesSection}>
          <div className={styles.valuesContainer}>
            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>👥</div>
              <div>
                <h2>Comunidad</h2>
                <p>
                  Personas que comparten conocimiento real en el terreno.
                </p>
              </div>
            </div>

            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>📡</div>
              <div>
                <h2>Tecnología</h2>
                <p>
                  Comunicación fuera de la red, cuando más se necesita.
                </p>
              </div>
            </div>

            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>🌲</div>
              <div>
                <h2>Territorio</h2>
                <p>
                  Experiencias desde la realidad de nuestros bosques.
                </p>
              </div>
            </div>

            <div className={styles.valueItem}>
              <div className={styles.valueIcon}>🛡️</div>
              <div>
                <h2>Prevención</h2>
                <p>
                  Información para actuar antes y mejor.
                </p>
              </div>
            </div>
          </div>
        </section>
          <section className={styles.discoverSection}>
          <h2 className={styles.discoverTitle}>Descubrí más</h2>

          <div className={styles.discoverContainer}>
            <article className={styles.discoverCard}>
              <div className={styles.discoverIcon}>📖</div>

              <div>
                <h3>Guías y tutoriales</h3>
                <p>
                  Aprendé paso a paso cómo usar Meshtastic en tus proyectos.
                </p>
                <Link to="/docs/intro">Ir a las guías →</Link>
              </div>
            </article>

            <article className={styles.discoverCard}>
              <div className={styles.discoverIcon}>⚙️</div>

              <div>
                <h3>Experiencias reales</h3>
                <p>
                  Conocé historias, pruebas y desafíos desde el terreno.
                </p>
                <Link to="/blog">Leer experiencias →</Link>
              </div>
            </article>

            <article className={styles.discoverCard}>
              <div className={styles.discoverIcon}>▤</div>

              <div>
                <h3>Últimas publicaciones</h3>
                <p>
                  Mantenete al día con las novedades del proyecto.
                </p>
                <Link to="/blog">Ver el blog →</Link>
              </div>
            </article>
          </div>
        </section>
      </main>
      <footer className={styles.siteFooter}>
        <div className={styles.footerContainer}>

          <div className={styles.footerBrand}>
            <img
              src={useBaseUrl("/img/Logo-Color-Claro.png")}
              alt="Ñandé"
              className={styles.footerLogo}
            />
          </div>

          <div className={styles.footerMessage}>
            <p>
              Todos conectados
              <br />
              combatiendo el fuego
            </p>
          </div>

          <div className={styles.footerSocial}>
            <h2>Seguinos</h2>

            <div className={styles.socialLinks}>
              <a
                href="https://www.facebook.com/profile.php?id=61594265843058"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <span className={styles.socialIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M14 8h3V4h-3c-3.3 0-5 1.7-5 5v3H6v4h3v8h4v-8h3l1-4h-4V9c0-.7.3-1 1-1z" />
                  </svg>
                </span>
                Facebook
              </a>

              <a
                href="https://x.com/nandelatok"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
              >
                <span className={styles.socialIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817-5.964 6.817H1.684l7.73-8.835L1.74 2.25H8.564l4.713 6.231 4.967-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                  </svg>
                </span>
                X
              </a>

              <a
                href="https://www.instagram.com/nandelatok/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <span className={styles.socialIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.25-3.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
                  </svg>
                </span>
                Instagram
              </a>

              <a
                href="https://www.tiktok.com/@nandelatok"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
              >
                <span className={styles.socialIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-3.77V2h-3.45v13.67a2.9 2.9 0 1 1-2-2.74v-3.5a6.4 6.4 0 1 0 5.45 6.31V8.8a8.3 8.3 0 0 0 4.87 1.57V6.92a4.84 4.84 0 0 1-1.1-.23z" />
                  </svg>
                </span>
                TikTok
              </a>

              <a
                href="https://www.youtube.com/@nandelat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
              >
                <span className={styles.socialIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.8zM9.6 15.5v-7l6.2 3.5-6.2 3.5z" />
                  </svg>
                </span>
                YouTube
              </a>

              <a
                href="https://chat.whatsapp.com/CUYPQRVMW489Nfr76FJgdf"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <span className={styles.socialIcon}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2a10 10 0 0 0-8.66 15L2 22l5.17-1.35A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 6.93 12L18.3 17.2l.2.75-2.2.58A8 8 0 1 1 12 4zm-3.4 3.5c-.2 0-.5.07-.75.35-.25.28-.95.93-.95 2.27s.97 2.63 1.1 2.81c.14.18 1.9 3.05 4.7 4.15 2.32.91 2.8.73 3.3.68.5-.05 1.62-.66 1.85-1.3.23-.64.23-1.18.16-1.3-.07-.12-.25-.2-.53-.34-.28-.14-1.62-.8-1.87-.89-.25-.09-.43-.14-.61.14-.18.28-.7.89-.86 1.07-.16.18-.32.2-.6.07-.28-.14-1.16-.43-2.2-1.37-.81-.72-1.36-1.61-1.52-1.89-.16-.28-.02-.43.12-.57.12-.12.28-.32.41-.48.14-.16.18-.28.27-.46.09-.18.05-.34-.02-.48-.07-.14-.61-1.48-.84-2.03-.22-.53-.45-.46-.61-.46h-.55z" />
                  </svg>
                </span>
                WhatsApp
              </a>
            </div>
          </div>

        </div>

        <div className={styles.footerBottom}>
          <p>© 2026 Ñandé. Todos los derechos reservados.</p>
        </div>
      </footer>
    </Layout>
  );
}