import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {translate} from '@docusaurus/Translate';
import {
  IconComunidad,
  IconPrevencion,
  IconTecnologia,
  IconTerritorio,
} from '@site/src/components/BrandIcons';

import styles from './index.module.css';

const valores = [
  {
    key: 'comunidad',
    icon: IconComunidad,
    titulo: 'Comunidad',
    texto: 'Personas que comparten conocimiento real en el terreno.',
  },
  {
    key: 'tecnologia',
    icon: IconTecnologia,
    titulo: 'Tecnología',
    texto: 'Comunicación fuera de la red, cuando más se necesita.',
  },
  {
    key: 'territorio',
    icon: IconTerritorio,
    titulo: 'Territorio',
    texto: 'Experiencias desde la realidad de nuestros bosques.',
  },
  {
    key: 'prevencion',
    icon: IconPrevencion,
    titulo: 'Prevención',
    texto: 'Información para actuar antes y mejor.',
  },
];

const accesos = [
  {
    key: 'proyecto',
    titulo: 'Proyecto',
    texto: 'Quiénes somos, por qué existimos y cómo trabajamos.',
    to: '/proyecto',
  },
  {
    key: 'documentacion',
    titulo: 'Documentación',
    texto: 'Guías y materiales técnicos para el combate contra el fuego.',
    to: '/docs/intro',
  },
  {
    key: 'bitacora',
    titulo: 'Bitácora',
    texto: 'Experiencias, pruebas y aprendizajes del terreno.',
    to: '/blog',
  },
  {
    key: 'recursos',
    titulo: 'Recursos',
    texto: 'La guía de Meshtastic, descargas y materiales de talleres.',
    to: '/recursos',
  },
  {
    key: 'transparencia',
    titulo: 'Financiadores y apoyos',
    texto: 'Quiénes sostienen el proyecto y qué se publica sobre el uso de los recursos.',
    to: '/transparencia',
  },
  {
    key: 'participacion',
    titulo: 'Contacto y participación',
    texto: 'Vías de contacto y formas de colaborar con el proyecto.',
    to: '/participacion',
  },
];

function Hero(): ReactNode {
  const eyebrow = translate({
    id: 'homepage.eyebrow',
    message:
      'Comunicaciones complementarias para el combate contra el fuego',
  });

  const tagline = translate({
    id: 'homepage.tagline',
    message: 'el camino de regreso nos une',
  });

  const description = translate({
    id: 'homepage.description',
    message:
      'Tecnología, comunidad y territorio para un futuro más seguro frente a los incendios forestales.',
  });

  const primaryLabel = translate({
    id: 'homepage.button',
    message: 'Ver la documentación',
  });

  const secondaryLabel = translate({
    id: 'homepage.blogButton',
    message: 'Explorar la bitácora',
  });

  const heroImage = useBaseUrl('/img/nande-hero.png');

  return (
    <header className={styles.hero}>
      <div className={`container ${styles.heroContent}`}>
        <div className={styles.heroText}>
          <p className={styles.eyebrow}>{eyebrow}</p>

          <Heading as="h1" className={styles.heroTitle}>
            ñandé
          </Heading>

          <p className={styles.heroTagline}>{tagline}</p>

          <p className={styles.heroDescription}>{description}</p>

          <div className={styles.buttons}>
            <Link className="button button--primary button--lg" to="/docs/intro">
              {primaryLabel}
            </Link>
            <Link className="button button--lg button--secondary" to="/blog">
              {secondaryLabel}
            </Link>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <img src={heroImage} alt="" width={2069} height={760} />
        </div>
      </div>
    </header>
  );
}

function Valores(): ReactNode {
  const titulo = translate({
    id: 'homepage.valores.title',
    message: 'Qué sustains',
  });

  return (
    <section className={styles.valoresSection} aria-labelledby="valores">
      <div className="container">
        <Heading as="h2" id="valores" className={styles.sectionTitle}>
          {titulo}
        </Heading>

        <div className={styles.valoresGrid}>
          {valores.map((valor) => {
            const Icon = valor.icon;
            return (
              <div className={styles.valorItem} key={valor.key}>
                <Icon className={styles.valorIcon} />
                <div>
                  <h3 className={styles.valorTitulo}>{valor.titulo}</h3>
                  <p className={styles.valorTexto}>{valor.texto}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Accesos(): ReactNode {
  const titulo = translate({
    id: 'homepage.accesos.title',
    message: 'Por dónde empezar',
  });

  const descripcion = translate({
    id: 'homepage.accesos.description',
    message:
      'Cada sección responde a una pregunta distinta: quiénes somos, qué sabemos, qué estamos probando y qué está pasando.',
  });

  return (
    <section className={styles.accesosSection} aria-labelledby="accesos">
      <div className="container">
        <Heading as="h2" id="accesos" className={styles.sectionTitle}>
          {titulo}
        </Heading>

        <p className={styles.sectionLead}>{descripcion}</p>

        <div className={styles.accesosGrid}>
          {accesos.map((acceso) => (
            <article className={styles.accesoCard} key={acceso.key}>
              <h3 className={styles.accesoTitulo}>{acceso.titulo}</h3>
              <p className={styles.accesoTexto}>{acceso.texto}</p>
              <Link className={styles.accesoEnlace} to={acceso.to}>
                {translate({
                  id: 'homepage.accesos.link',
                  message: 'Ver más',
                })}
                <span aria-hidden="true"> →</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Cta(): ReactNode {
  const titulo = translate({
    id: 'homepage.cta.title',
    message: 'Todos conectados combatiendo el fuego',
  });

  const texto = translate({
    id: 'homepage.cta.description',
    message:
      'Contanos una experiencia, reportá un problema o sumate a un taller. La comunicación de emergencia se mejora entre quienes la usan.',
  });

  const etiqueta = translate({
    id: 'homepage.cta.button',
    message: 'Cómo participar',
  });

  return (
    <section className={styles.ctaSection} aria-labelledby="cta">
      <div className={`container ${styles.ctaContent}`}>
        <Heading as="h2" id="cta" className={styles.ctaTitulo}>
          {titulo}
        </Heading>
        <p className={styles.ctaTexto}>{texto}</p>
        <Link className={styles.ctaBoton} to="/participacion">
          {etiqueta}
        </Link>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({
        id: 'homepage.title',
        message: 'ñandé · el camino de regreso nos une',
      })}
      description={translate({
        id: 'homepage.metaDescription',
        message:
          'Ñandé fortalece las comunicaciones complementarias de los combatientes del fuego con herramientas digitales abiertas: documentación, guías y bitácora del trabajo con Meshtastic.',
      })}>
      <Hero />
      <main>
        <Valores />
        <Accesos />
        <Cta />
      </main>
    </Layout>
  );
}
