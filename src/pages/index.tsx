import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {
  IconComunidad,
  IconPrevencion,
  IconTecnologia,
  IconTerritorio,
} from '@site/src/components/BrandIcons';
import {portada} from '@site/src/data/portada';
import {useCurrentLocale} from '@site/src/utils/locale';

import styles from './index.module.css';

const ICONOS = {
  comunidad: IconComunidad,
  tecnologia: IconTecnologia,
  territorio: IconTerritorio,
  prevencion: IconPrevencion,
};

export default function Home(): ReactNode {
  const currentLocale = useCurrentLocale();
  const es = currentLocale !== 'en';
  const t = (texto: {es: string; en: string}) => (es ? texto.es : texto.en);

  const ilustracion = useBaseUrl('/img/portada/hero.jpg');

  return (
    <Layout
      title={t(portada.heroe.titular)}
      description={t(portada.heroe.bajada)}>
      <div className={styles.pagina}>
        <header className={styles.hero}>
          <img
            src={ilustracion}
            alt=""
            className={styles.heroIlustracion}
            width={2000}
            height={735}
          />
          <div className={styles.heroVelo} aria-hidden="true" />
          <div className={styles.heroNiebla} aria-hidden="true" />
          <div className={`container ${styles.heroContenido}`}>
            <div className={styles.heroTexto}>
              <p className={styles.heroAntetitulo}>
                {t(portada.heroe.antetitulo)}
              </p>

              <Heading as="h1" className={styles.heroTitular}>
                {t(portada.heroe.titular)}
              </Heading>

              <p className={styles.heroBajada}>{t(portada.heroe.bajada)}</p>

              <div className={styles.heroBotones}>
                <Link
                  className="button button--primary button--lg"
                  to="/recursos">
                  {t(portada.heroe.botonPrimario)}
                </Link>
                <Link
                  className="button button--secondary button--lg"
                  to="/bitacora">
                  {t(portada.heroe.botonSecundario)}
                </Link>
              </div>
            </div>
          </div>
        </header>

        <main>
          <section className={styles.valoresSeccion} aria-labelledby="valores">
            <div className="container">
              <div className={styles.valores}>
                {portada.valores.items.map((valor) => {
                  const Icono = ICONOS[valor.icono];
                  return (
                    <div className={styles.valor} key={valor.clave}>
                      <Icono className={styles.valorIcono} />
                      <h2 className={styles.valorTitulo}>{t(valor.titulo)}</h2>
                      <p className={styles.valorTexto}>{t(valor.texto)}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <section className={styles.puertasSeccion} aria-labelledby="puertas">
            <div className="container">
              <Heading as="h2" id="puertas" className={styles.tituloSeccion}>
                {t(portada.puertas.titulo)}
              </Heading>
              <div className={styles.puertasGrilla}>
                {portada.puertas.items.map((item) => (
                  <Link className={styles.puerta} to={item.href} key={item.clave}>
                    <h3 className={styles.puertaTitulo}>{t(item.titulo)}</h3>
                    <p className={styles.puertaTexto}>{t(item.texto)}</p>
                    <span className={styles.puertaEnlace}>
                      {es ? 'Ver más' : 'See more'}{' '}
                      <span aria-hidden="true">→</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className={styles.cierreSeccion} aria-labelledby="cierre">
            <div className={`container ${styles.cierreContenido}`}>
              <Heading as="h2" id="cierre" className={styles.cierreTitulo}>
                {t(portada.cierre.titular)}
              </Heading>
              <p className={styles.cierreTexto}>{t(portada.cierre.texto)}</p>
              <Link
                className="button button--primary button--lg"
                to="/participacion">
                {t(portada.cierre.boton)}
              </Link>
            </div>
          </section>
        </main>

        <div className={styles.transicionPie} aria-hidden="true" />
      </div>
    </Layout>
  );
}
