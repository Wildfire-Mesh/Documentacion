import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {financiadores} from '@site/src/data/financiadores';
import datosColectivo from '@site/src/data/opencollective.json';
import {useCurrentLocale} from '@site/src/utils/locale';

import styles from './Financiadores.module.css';

/**
 * Componentes de la página "Financiadores y apoyos".
 *
 * Los textos salen de src/data/financiadores.ts (única fuente, en español e
 * inglés) y los datos públicos del colectivo de Open Collective llegan desde
 * src/data/opencollective.json, que genera scripts/sync-opencollective.mjs.
 *
 * La página no publica cifras: la constante `publicarCifras` de este archivo
 * las habilita solo cuando el equipo lo autoriza.
 */

const publicarCifras = false;

function useTextos() {
  const currentLocale = useCurrentLocale();
  const es = currentLocale !== 'en';
  return {
    es,
    t: (texto: {es: string; en: string}) => (es ? texto.es : texto.en),
  };
}

/**
 * Convierte los **marcados** de los textos en negrita, para que un dato
 * clave dentro de un párrafo se destaque sin escribir HTML en los datos.
 */
function conNegrita(texto: string): ReactNode[] {
  return texto.split('**').map((parte, indice) =>
    indice % 2 === 1 ? <strong key={indice}>{parte}</strong> : parte,
  );
}

function fechaCorta(iso: string | null): string {
  if (!iso) {
    return '';
  }
  const fecha = new Date(iso);
  if (Number.isNaN(fecha.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(fecha);
}

function monto(valor: number | null, moneda: string, es: boolean): string {
  if (valor === null) {
    return '—';
  }
  return (valor / 100).toLocaleString(es ? 'es-ES' : 'en-US', {
    style: 'currency',
    currency: moneda,
  });
}

/** Encabezado de la página: la bajada y los dos llamados a la acción. */
export function BandaFinanciadores(): ReactNode {
  const {t} = useTextos();
  return (
    <div className={styles.banda}>
      <p className={styles.bandaAntetitulo}>
        {t(financiadores.banda.antetitulo)}
      </p>
      <p className={styles.bandaBajada}>{t(financiadores.banda.bajada)}</p>
      <div className={styles.bandaBotones}>
        <a
          className="button button--primary button--lg"
          href="https://opencollective.com/wildfiremesh/donate"
          target="_blank"
          rel="noopener noreferrer">
          {t(financiadores.banda.botonPrimario)}
        </a>
        <a
          className={`button button--secondary button--lg ${styles.bandaBotonEnlace}`}
          href="#transparencia-financiera">
          {t(financiadores.banda.botonSecundario)}
        </a>
      </div>
    </div>
  );
}

/** Aclaración de nombre: Ñandé y WildFire Mesh son el mismo proyecto. */
export function NotaNombre(): ReactNode {
  const {t} = useTextos();
  return (
    <aside className={styles.nota}>
      <p className={styles.notaTitulo}>{t(financiadores.nombre.titulo)}</p>
      <p className={styles.notaTexto}>{conNegrita(t(financiadores.nombre.texto))}</p>
    </aside>
  );
}

/** Los financiadores, en tarjetas. */
export function TarjetasFinanciadores(): ReactNode {
  const {t} = useTextos();
  return (
    <div className={styles.tarjetas}>
      {financiadores.apoyantes.items.map((item) => (
        <article className={styles.tarjeta} key={item.clave}>
          {item.marca ? (
            <p className={styles.tarjetaMarca}>{t(item.marca)}</p>
          ) : null}
          {item.logo ? (
            <img
              src={useBaseUrl(item.logo)}
              alt={item.nombre}
              className={styles.tarjetaLogo}
            />
          ) : (
            <span className={styles.tarjetaNombre}>{item.nombre}</span>
          )}
          <div className={styles.tarjetaCabecera}>
            {item.logo ? null : (
              <span className={styles.tarjetaNombre}>{item.nombre}</span>
            )}
            <span className={styles.tarjetaRol}>{t(item.rol)}</span>
          </div>
          <p className={styles.tarjetaTexto}>{t(item.descripcion)}</p>
          {item.href ? (
            <a
              className={styles.tarjetaEnlace}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer">
              {item.enlace ? t(item.enlace) : item.nombre}
              <span aria-hidden="true"> →</span>
            </a>
          ) : null}
        </article>
      ))}
    </div>
  );
}

/** Organizaciones colaboradoras y brigadas. */
export function TarjetasOrganizaciones(): ReactNode {
  const {t} = useTextos();
  const base = useBaseUrl('/');

  const grupos = [
    {
      clave: 'colaboradoras',
      titulo: financiadores.organizaciones.categorias[1].titulo,
      items: financiadores.organizaciones.colaboradoras,
    },
    {
      clave: 'brigadas',
      titulo: financiadores.organizaciones.categorias[2].titulo,
      items: financiadores.organizaciones.brigadas,
    },
  ].filter((grupo) => grupo.items.length > 0);

  if (grupos.length === 0) {
    return null;
  }

  return (
    <div className={styles.grupos}>
      {grupos.map((grupo) => (
        <section className={styles.grupo} key={grupo.clave}>
          <p className={styles.grupoTitulo}>{t(grupo.titulo)}</p>
          {grupo.clave === 'brigadas' ? (
            <p className={styles.grupoTexto}>{t(financiadores.organizaciones.acuerdo)}</p>
          ) : null}
          <div className={styles.tarjetas}>
            {grupo.items.map((item) => (
              <article className={styles.tarjeta} key={item.clave}>
                <div className={styles.tarjetaCabecera}>
                  <span className={styles.tarjetaNombre}>{item.nombre}</span>
                </div>
                <p className={styles.tarjetaTexto}>{t(item.descripcion)}</p>
                {item.href ? (
                  <a
                    className={styles.tarjetaEnlace}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer">
                    {item.enlace ? t(item.enlace) : item.nombre}
                    <span aria-hidden="true"> →</span>
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ))}

      <figure className={styles.terrenoFoto}>
        <img
          src={`${base}img/financiadores/taller-brigadas.jpg`}
          alt={t({
            es: 'La primera capacitación práctica de Ñandé, con las brigadas Chiviquín, La Chilca e Inchín y los equipos entregados.',
            en: 'Ñandé’s first hands-on workshop, with the Chiviquín, La Chilca and Inchín brigades and the equipment provided.',
          })}
          className={styles.terrenoImagen}
          loading="lazy"
        />
        <figcaption className={styles.terrenoPie}>
          {t({
            es: 'Primera capacitación práctica, en San Isidro (Santa María, Córdoba).',
            en: 'First hands-on workshop, in San Isidro (Santa María, Córdoba).',
          })}
        </figcaption>
      </figure>
    </div>
  );
}

/** Cómo aportar: la explicación y los accesos directos a Open Collective. */
export function BloqueAportar(): ReactNode {
  const {t} = useTextos();
  return (
    <div className={styles.bloque}>
      <p className={styles.bloqueTexto}>{t(financiadores.aportar.bajada)}</p>
      <div className={styles.enlaces}>
        {financiadores.aportar.enlaces.map((enlace) => (
          <a
            className={styles.enlace}
            key={enlace.clave}
            href={enlace.href}
            target="_blank"
            rel="noopener noreferrer">
            <span className={styles.enlaceTitulo}>{t(enlace.titulo)}</span>
            <span className={styles.enlaceTexto}>{t(enlace.descripcion)}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/** Transparencia: quién recibe, en qué se usa, qué se publica y dónde. */
export function PanelTransparencia(): ReactNode {
  const {t, es} = useTextos();
  const fecha = fechaCorta(datosColectivo.ultimaTransaccion);

  return (
    <div className={styles.panel}>
      <dl className={styles.fichas}>
        {financiadores.transparencia.pasos.map((paso) => (
          <div className={styles.ficha} key={paso.clave}>
            <dt className={styles.fichaPregunta}>{t(paso.pregunta)}</dt>
            <dd className={styles.fichaRespuesta}>
              {conNegrita(t(paso.respuesta))}
            </dd>
          </div>
        ))}
      </dl>

      {publicarCifras && datosColectivo.totales.recibido !== null ? (
        <div className={styles.cifras}>
          <div className={styles.cifra}>
            <span className={styles.cifraValor}>
              {monto(datosColectivo.totales.recibido, datosColectivo.moneda, es)}
            </span>
            <span className={styles.cifraEtiqueta}>
              {es ? 'Recibido' : 'Received'}
            </span>
          </div>
          <div className={styles.cifra}>
            <span className={styles.cifraValor}>
              {monto(datosColectivo.totales.gastado, datosColectivo.moneda, es)}
            </span>
            <span className={styles.cifraEtiqueta}>{es ? 'Gastado' : 'Spent'}</span>
          </div>
          <div className={styles.cifra}>
            <span className={styles.cifraValor}>{datosColectivo.conteo.gastos}</span>
            <span className={styles.cifraEtiqueta}>
              {es ? 'Gastos publicados' : 'Published expenses'}
            </span>
          </div>
        </div>
      ) : null}

      <div className={styles.enlaces}>
        {financiadores.transparencia.enlaces.map((enlace) => (
          <a
            className={styles.enlace}
            key={enlace.clave}
            href={enlace.href}
            target="_blank"
            rel="noopener noreferrer">
            <span className={styles.enlaceTitulo}>{t(enlace.titulo)}</span>
            <span className={styles.enlaceTexto}>{t(enlace.descripcion)}</span>
          </a>
        ))}
      </div>

      <p className={styles.sello}>
        {es
          ? 'Registro público de Open Collective'
          : 'Open Collective public ledger'}
        {fecha
          ? ` · ${es ? 'última actividad registrada' : 'last recorded activity'}: ${fecha}`
          : ''}
      </p>
    </div>
  );
}

/** El equipamiento que el proyecto suministró a cada brigada. */
export function MosaicoEquipamiento(): ReactNode {
  const {t} = useTextos();
  const base = useBaseUrl('/');

  return (
    <div className={styles.bloque}>
      <div className={styles.mosaico}>
        {financiadores.equipamiento.items.map((item) => (
          <figure className={styles.equipo} key={item.clave}>
            <img
              src={`${base}${item.imagen.replace(/^\//, '')}`}
              alt={item.nombre}
              className={styles.equipoImagen}
              loading="lazy"
            />
            <figcaption className={styles.equipoPie}>
              <span className={styles.equipoNombre}>{item.nombre}</span>
              <span className={styles.equipoTexto}>{t(item.descripcion)}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/** Las formas de aportar que no requieren dinero. */
export function OtrasAportaciones(): ReactNode {
  const {t} = useTextos();
  return (
    <div className={styles.otras}>
      <p className={styles.otrasBajada}>
        {t(financiadores.otrasAportaciones.bajada)}
      </p>
      <ul className={styles.otrasLista}>
        {financiadores.otrasAportaciones.items.map((item) => (
          <li className={styles.otra} key={item.clave}>
            <p className={styles.otraTitulo}>{t(item.titulo)}</p>
            <p className={styles.otraTexto}>{t(item.texto)}</p>
          </li>
        ))}
      </ul>
      <Link
        className="button button--primary button--lg"
        to="/participacion">
        {t(financiadores.otrasAportaciones.boton)}
      </Link>
    </div>
  );
}
