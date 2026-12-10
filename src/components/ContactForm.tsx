import type {ChangeEvent, FormEvent, ReactNode} from 'react';
import {useRef, useState} from 'react';
import {translate} from '@docusaurus/Translate';

import styles from './ContactForm.module.css';

/**
 * Casilla institucional de Ñandé. Mientras esté vacía, el formulario
 * entrega el mensaje copiado al portapapeles y muestra los canales
 * alternativos. Con una dirección cargada, abre el cliente de correo.
 */
const CORREO_CONTACTO = 'nandelatoficial@gmail.com';

type Valores = {
  nombre: string;
  email: string;
  telefono: string;
  motivo: string;
  mensaje: string;
  verificacion: string;
};

type Errores = Partial<Record<keyof Valores, string>>;

const MOTIVOS = [
  {value: 'general', mensaje: 'Consulta general'},
  {value: 'documentacion', mensaje: 'Documentación y guías'},
  {value: 'taller', mensaje: 'Participar en un taller'},
  {value: 'problema', mensaje: 'Reportar un problema'},
  {value: 'colaboracion', mensaje: 'Propuesta de colaboración'},
  {value: 'otro', mensaje: 'Otro'},
];

const valoresIniciales: Valores = {
  nombre: '',
  email: '',
  telefono: '',
  motivo: 'general',
  mensaje: '',
  verificacion: '',
};

function etiquetaMotivo(valor: string): string {
  const motivo = MOTIVOS.find((item) => item.value === valor);
  if (!motivo) {
    return valor;
  }
  return translate({
    id: `contactform.motivo.${motivo.value}`,
    message: motivo.mensaje,
  });
}

export default function ContactForm(): ReactNode {
  const [valores, setValores] = useState(valoresIniciales);
  const [errores, setErrores] = useState<Errores>({});
  const [enviado, setEnviado] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const [mensajePreparado, setMensajePreparado] = useState('');
  const formularioRef = useRef<HTMLFormElement>(null);
  const primerErrorRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(
    null,
  );

  function validar(actual: Valores): Errores {
    const nuevos: Errores = {};
    if (actual.nombre.trim().length === 0) {
      nuevos.nombre = translate({
        id: 'contactform.error.nombre',
        message: 'Escribí tu nombre.',
      });
    }
    if (actual.email.trim().length === 0) {
      nuevos.email = translate({
        id: 'contactform.error.emailVacio',
        message: 'Escribí tu correo electrónico.',
      });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(actual.email.trim())) {
      nuevos.email = translate({
        id: 'contactform.error.emailFormato',
        message: 'Revisá el formato del correo electrónico.',
      });
    }
    if (actual.mensaje.trim().length < 20) {
      nuevos.mensaje = translate({
        id: 'contactform.error.mensaje',
        message: 'Contanos un poco más: al menos 20 caracteres.',
      });
    }
    return nuevos;
  }

  function manejarCambio(
    campo: keyof Valores,
    evento: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const valor = evento.target.value;
    setValores((actual) => ({...actual, [campo]: valor}));
    setEnviado(false);
    setCopiado(false);
    if (errores[campo]) {
      const error = validar({...valores, [campo]: valor})[campo];
      setErrores((actual) => ({...actual, [campo]: error}));
    }
  }

  function manejarBlur(campo: keyof Valores) {
    const error = validar(valores)[campo];
    setErrores((actual) => ({...actual, [campo]: error}));
  }

  function componerMensaje(): string {
    const lineas = [
      `Nombre: ${valores.nombre.trim()}`,
      `Correo: ${valores.email.trim()}`,
    ];
    if (valores.telefono.trim().length > 0) {
      lineas.push(`Teléfono: ${valores.telefono.trim()}`);
    }
    lineas.push(`Motivo: ${etiquetaMotivo(valores.motivo)}`, '', valores.mensaje.trim());
    return lineas.join('\n');
  }

  async function copiar(texto: string): Promise<boolean> {
    try {
      await navigator.clipboard.writeText(texto);
      return true;
    } catch {
      return false;
    }
  }

  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const nuevosErrores = validar(valores);
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length > 0) {
      setEnviado(false);
      setCopiado(false);
      const primero = (Object.keys(nuevosErrores) as (keyof Valores)[])[0];
      primerErrorRef.current = formularioRef.current?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        `[name="${primero}"]`,
      ) ?? null;
      primerErrorRef.current?.focus();
      return;
    }

    if (valores.verificacion.length > 0) {
      setEnviado(true);
      return;
    }

    const cuerpo = componerMensaje();
    const asunto = `[Ñandé] ${etiquetaMotivo(valores.motivo)}`;

    if (CORREO_CONTACTO.length > 0) {
      window.location.href = `mailto:${CORREO_CONTACTO}?subject=${encodeURIComponent(
        asunto,
      )}&body=${encodeURIComponent(cuerpo)}`;
      setEnviado(true);
      return;
    }

    setMensajePreparado(cuerpo);
    setCopiado(false);
    copiar(cuerpo).then((ok) => setCopiado(ok));
  }

  const listaErrores = (Object.keys(errores) as (keyof Valores)[]).filter(
    (campo) => errores[campo],
  );

  return (
    <div className={styles.envoltorio}>
      <form
        ref={formularioRef}
        className={styles.formulario}
        noValidate
        onSubmit={manejarEnvio}>
        {listaErrores.length > 0 && (
          <div className={styles.resumen} role="alert">
            <p className={styles.resumenTitulo}>
              {translate({
                id: 'contactform.error.resumen',
                message: 'Revisá los campos marcados:',
              })}
            </p>
            <ul className={styles.resumenLista}>
              {listaErrores.map((campo) => (
                <li key={campo}>
                  <a href={`#contacto-${campo}`}>{errores[campo]}</a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={styles.grilla}>
          <div className={styles.campo}>
            <label className={styles.etiqueta} htmlFor="contacto-nombre">
              {translate({
                id: 'contactform.nombre',
                message: 'Nombre y apellido',
              })}
              <span className={styles.requerido} aria-hidden="true">
                *
              </span>
            </label>
            <input
              className={styles.entrada}
              id="contacto-nombre"
              name="nombre"
              type="text"
              autoComplete="name"
              value={valores.nombre}
              onChange={(evento) => manejarCambio('nombre', evento)}
              onBlur={() => manejarBlur('nombre')}
              aria-required="true"
              aria-invalid={errores.nombre ? 'true' : undefined}
              aria-describedby={errores.nombre ? 'contacto-nombre-error' : undefined}
            />
            {errores.nombre && (
              <p className={styles.error} id="contacto-nombre-error">
                {errores.nombre}
              </p>
            )}
          </div>

          <div className={styles.campo}>
            <label className={styles.etiqueta} htmlFor="contacto-email">
              {translate({
                id: 'contactform.email',
                message: 'Correo electrónico',
              })}
              <span className={styles.requerido} aria-hidden="true">
                *
              </span>
            </label>
            <input
              className={styles.entrada}
              id="contacto-email"
              name="email"
              type="email"
              autoComplete="email"
              value={valores.email}
              onChange={(evento) => manejarCambio('email', evento)}
              onBlur={() => manejarBlur('email')}
              aria-required="true"
              aria-invalid={errores.email ? 'true' : undefined}
              aria-describedby={errores.email ? 'contacto-email-error' : undefined}
            />
            {errores.email && (
              <p className={styles.error} id="contacto-email-error">
                {errores.email}
              </p>
            )}
          </div>

          <div className={styles.campo}>
            <label className={styles.etiqueta} htmlFor="contacto-telefono">
              {translate({
                id: 'contactform.telefono',
                message: 'Teléfono (opcional)',
              })}
            </label>
            <input
              className={styles.entrada}
              id="contacto-telefono"
              name="telefono"
              type="tel"
              autoComplete="tel"
              value={valores.telefono}
              onChange={(evento) => manejarCambio('telefono', evento)}
              onBlur={() => manejarBlur('telefono')}
            />
          </div>

          <div className={styles.campo}>
            <label className={styles.etiqueta} htmlFor="contacto-motivo">
              {translate({
                id: 'contactform.motivo',
                message: 'Motivo',
              })}
              <span className={styles.requerido} aria-hidden="true">
                *
              </span>
            </label>
            <select
              className={styles.entrada}
              id="contacto-motivo"
              name="motivo"
              value={valores.motivo}
              onChange={(evento) => manejarCambio('motivo', evento)}
              onBlur={() => manejarBlur('motivo')}
              aria-required="true">
              {MOTIVOS.map((motivo) => (
                <option key={motivo.value} value={motivo.value}>
                  {etiquetaMotivo(motivo.value)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.campo}>
          <label className={styles.etiqueta} htmlFor="contacto-mensaje">
            {translate({
              id: 'contactform.mensaje',
              message: 'Mensaje',
            })}
            <span className={styles.requerido} aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            className={`${styles.entrada} ${styles.area}`}
            id="contacto-mensaje"
            name="mensaje"
            rows={6}
            value={valores.mensaje}
            onChange={(evento) => manejarCambio('mensaje', evento)}
            onBlur={() => manejarBlur('mensaje')}
            aria-required="true"
            aria-invalid={errores.mensaje ? 'true' : undefined}
            aria-describedby={errores.mensaje ? 'contacto-mensaje-error' : undefined}
          />
          {errores.mensaje && (
            <p className={styles.error} id="contacto-mensaje-error">
              {errores.mensaje}
            </p>
          )}
        </div>

        <div className={styles.trampa} aria-hidden="true">
          <label htmlFor="contacto-verificacion">
            {translate({
              id: 'contactform.verificacion',
              message: 'Verificación',
            })}
          </label>
          <input
            id="contacto-verificacion"
            name="verificacion"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={valores.verificacion}
            onChange={(evento) => manejarCambio('verificacion', evento)}
          />
        </div>

        <div className={styles.acciones}>
          <button className="button button--primary" type="submit">
            {translate({
              id: 'contactform.enviar',
              message: 'Enviar formulario',
            })}
          </button>
          <p className={styles.nota}>
            {translate({
              id: 'contactform.nota',
              message: 'Los campos marcados con * son obligatorios.',
            })}
          </p>
        </div>

        <div className={styles.estado} role="status" aria-live="polite">
          {enviado && (
            <p className={styles.exito}>
              {translate({
                id: 'contactform.exito',
                message:
                  'Listo: tu mensaje quedó preparado. Si se abrió tu programa de correo, sólo falta enviarlo.',
              })}
            </p>
          )}
          {!enviado && copiado && (
            <div className={styles.panel}>
              <p className={styles.exito}>
                {translate({
                  id: 'contactform.copiado',
                  message:
                    'Copiamos tu mensaje al portapapeles para que lo envíes por el canal que prefieras.',
                })}
              </p>
              <pre className={styles.pre}>{mensajePreparado}</pre>
              <p className={styles.nota}>
                {translate({
                  id: 'contactform.copiado.nota',
                  message:
                    'Todavía no publicamos una casilla institucional: por ahora el mensaje se envía por WhatsApp, por GitHub o por las redes que están al pie del sitio.',
                })}
              </p>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
