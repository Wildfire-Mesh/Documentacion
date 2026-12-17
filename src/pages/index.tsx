import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {
  IconComunidad,
  IconDocumento,
  IconTerritorio,
} from '@site/src/components/BrandIcons';
import {articulos} from '@site/src/data/articulos';
import {exploraciones} from '@site/src/data/exploraciones';
import {portada} from '@site/src/data/portada';
import {useCurrentLocale} from '@site/src/utils/locale';

import styles from './index.module.css';

const ICONOS = {
  documento: IconDocumento,
  terreno: IconTerritorio,
  aprendizaje: IconComunidad,
};

export default function Home(): ReactNode {
  const currentLocale = useCurrentLocale();
  const es = currentLocale !== 'en';
  const t = (texto: {es: string; en: string}) => (es ? texto.es : texto.en);

  const lockup = useBaseUrl('/img/brand/logo-vertical-blanco.svg');
  const imagenes = portada.galeria.items.map((item) => ({
    ...item,
    src: useBaseUrl(item.imagen),
  }));

  const contadores = portada.contadores.map((contador) => {
    if (contador.clave === 'exploraciones') {
      return {...contador, valor: exploraciones.length};
    }
    if (contador.clave === 'articulos') {
      return {...contador, valor: articulos.length};
    }
    return {...contador, valor: contador.valor ?? 0};
  });

  return (
    <Layout
      title={t(portada.heroe.titular)}
      description={t(portada.heroe.bajada)}>
      <header className={styles.hero}>
        <div className={`container ${styles.heroContenido}`}>
          <div className={styles.heroTexto}>
            <p className={styles.heroAntetitulo}>{t(portada.heroe.antetitulo)}</p>
            <Heading as="h1" className={styles.heroTitular}>
              {t(portada.heroe.titular)}
            </Heading>
            <p className={styles.heroBajada}>{t(portada.heroe.bajada)}</p>
            <div className={styles.heroBotones}>
              <Link className="button button--primary button--lg" to="/recursos">
                {t(portada.heroe.botonPrimario)}
              </Link>
              <Link className="button button--secondary button--lg" to="/bitacora">
                {t(portada.heroe.botonSecundario)}
              </Link>
            </div>
            <p className={styles.heroNota}>{t(portada.heroe.pieDeHero)}</p>
          </div>
          <div className={styles.heroPanel}>
            <img
              src={lockup}
              alt="Ñandé · el camino de regreso nos une"
              className={styles.heroLockup}
              width={220}
              height={220}
            />
          </div>
        </div>
      </header>

      <main>
        <section className={styles.contadoresSeccion} aria-label="Ñandé en números">
          <div className={`container ${styles.contadores}`}>
            {contadores.map((contador) => (
              <div className={styles.contador} key={contador.clave}>
                <span className={styles.contadorValor}>{contador.valor}</span>
                <span className={styles.contadorEtiqueta}>{t(contador.etiqueta)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.hacemosSeccion} aria-labelledby="hacemos">
          <div className="container">
            <Heading as="h2" id="hacemos" className={styles.tituloSeccion}>
              {t(portada.hacemos.titulo)}
            </Heading>
            <div className={styles.hacemosGrilla}>
              {portada.hacemos.items.map((item) => {
                const Icono = ICONOS[item.icono];
                return (
                  <article className={styles.hacemosItem} key={item.clave}>
                    <Icono className={styles.hacemosIcono} />
                    <h3 className={styles.hacemosTitulo}>{t(item.titulo)}</h3>
                    <p className={styles.hacemosTexto}>{t(item.texto)}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className={styles.explorandoSeccion} aria-labelledby="explorando">
          <div className="container">
            <Heading as="h2" id="explorando" className={styles.tituloSeccionClaro}>
              {t(portada.explorando.titulo)}
            </Heading>
            <p className={styles.explorandoBajada}>{t(portada.explorando.bajada)}</p>
            <div className={styles.explorandoGrilla}>
              {portada.explorando.items.map((item) => (
                <article className={styles.explorandoItem} key={item.clave}>
                  <span className={styles.explorandoEstado}>
                    {item.estado === 'objetivo'
                      ? es
                        ? 'Objetivo'
                        : 'Goal'
                      : es
                        ? 'En exploración'
                        : 'Being explored'}
                  </span>
                  <h3 className={styles.explorandoTitulo}>{t(item.titulo)}</h3>
                  <p className={styles.explorandoTexto}>{t(item.texto)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.galeriaSeccion} aria-labelledby="galeria">
          <div className="container">
            <Heading as="h2" id="galeria" className={styles.tituloSeccion}>
              {t(portada.galeria.titulo)}
            </Heading>
            <ul className={styles.galeria}>
              {imagenes.map((item) => (
                <li className={styles.galeriaItem} key={item.clave}>
                  <img
                    src={item.src}
                    alt={t(item.alt)}
                    className={styles.galeriaImagen}
                    loading="lazy"
                  />
                  <p className={styles.galeriaPie}>{t(item.pie)}</p>
                </li>
              ))}
            </ul>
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
                    {es ? 'Ver más' : 'See more'} <span aria-hidden="true">→</span>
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
            <Link className={styles.cierreBoton} to="/participacion">
              {t(portada.cierre.boton)}
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
