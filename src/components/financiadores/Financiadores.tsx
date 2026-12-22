import type {ReactNode} from 'react';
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
 * Las cifras no se publican mientras el equipo no las autorice: la constante
 * `publicarCifras` de este archivo lo controla.
 */

/** Publicar o no las cifras del colectivo. Requiere autorización del equipo. */
const publicarCifras = false;

function useTextos() {
  const currentLocale = useCurrentLocale();
  const es = currentLocale !== 'en';
  return {
    es,
    t: (texto: {es: string; en: string}) => (es ? texto.es : texto.en),
  };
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

/** Financiadores, organizaciones colaboradoras y brigadas, por tipo de vínculo. */
export function TarjetasFinanciadores(): ReactNode {
  const {t} = useTextos();

  type ItemGrupo = {
    clave: string;
    nombre: string;
    descripcion: {es: string; en: string};
    href?: string;
    logo?: string;
    rol?: {es: string; en: string};
    enlace?: {es: string; en: string};
  };

  const grupos: {
    clave: string;
    titulo: {es: string; en: string};
    items: ItemGrupo[];
  }[] = [
    {
      clave: 'financiadores',
      titulo: financiadores.organizaciones.categorias[0].titulo,
      items: financiadores.apoyantes.items.map((item) => ({
        clave: item.clave,
        nombre: item.nombre,
        descripcion: item.descripcion,
        href: item.href,
        logo: item.logo,
        rol: item.rol,
        enlace: item.enlace,
      })),
    },
    {
      clave: 'colaboradoras',
      titulo: financiadores.organizaciones.categorias[1].titulo,
      items: financiadores.organizaciones.colaboradoras.map((item) => ({
        clave: item.clave,
        nombre: item.nombre,
        descripcion: item.descripcion,
        href: item.href,
        logo: item.logo,
      })),
    },
    {
      clave: 'brigadas',
      titulo: financiadores.organizaciones.categorias[2].titulo,
      items: financiadores.organizaciones.brigadas.map((item) => ({
        clave: item.clave,
        nombre: item.nombre,
        descripcion: item.descripcion,
        href: item.href,
        logo: item.logo,
      })),
    },
  ].filter((grupo) => grupo.items.length > 0);

  return (
    <div className={styles.grupos}>
      {grupos.map((grupo) => (
        <section className={styles.grupo} key={grupo.clave}>
          <p className={styles.grupoTitulo}>{t(grupo.titulo)}</p>
          <div className={styles.tarjetas}>
            {grupo.items.map((item) => (
              <article className={styles.tarjeta} key={item.clave}>
                <div className={styles.tarjetaCabeza}>
                  {item.logo ? (
                    <img
                      src={useBaseUrl(item.logo)}
                      alt={item.nombre}
                      className={styles.tarjetaLogo}
                    />
                  ) : (
                    <span className={styles.tarjetaNombre}>{item.nombre}</span>
                  )}
                  {item.rol ? (
                    <span className={styles.tarjetaRol}>{t(item.rol)}</span>
                  ) : null}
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

/** Transparencia: cómo funciona el registro público y dónde se consulta. */
export function PanelTransparencia(): ReactNode {
  const {t, es} = useTextos();
  const fecha = fechaCorta(datosColectivo.ultimaTransaccion);

  return (
    <div className={styles.panel}>
      <ol className={styles.pasos}>
        {financiadores.transparencia.pasos.map((paso, indice) => (
          <li className={styles.paso} key={paso.clave}>
            <span className={styles.pasoNumero}>{indice + 1}</span>
            <div>
              <p className={styles.pasoTitulo}>{t(paso.titulo)}</p>
              <p className={styles.pasoTexto}>{t(paso.texto)}</p>
            </div>
          </li>
        ))}
      </ol>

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

/** Equipamiento puesto a disposición de las brigadas y fotos del trabajo. */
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

      <div className={styles.terreno}>
        <figure className={styles.terrenoFoto}>
          <img
            src={`${base}img/financiadores/taller-1.jpg`}
            alt={t({
              es: 'El primer taller práctico de Ñandé, con el equipo y los dispositivos en manos de los participantes.',
              en: 'Ñandé’s first hands-on workshop, with the team and the devices in the participants’ hands.',
            })}
            className={styles.terrenoImagen}
            loading="lazy"
          />
        </figure>
        <figure className={styles.terrenoFoto}>
          <img
            src={`${base}img/financiadores/brigada-caminata.jpg`}
            alt={t({
              es: 'Una brigada en marcha con el equipo de Ñandé en el terreno.',
              en: 'A brigade on the move with the Ñandé equipment in the field.',
            })}
            className={styles.terrenoImagen}
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  );
}
