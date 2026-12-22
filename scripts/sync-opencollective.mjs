#!/usr/bin/env node
/**
 * Trae los datos públicos del colectivo de Open Collective y los deja en
 * src/data/opencollective.json, que consume la página de Financiadores y
 * apoyos.
 *
 * El archivo generado queda versionado: si la API no responde (o el sitio se
 * construye sin conexión), el build sigue adelante con el último dato
 * guardado. Sólo se publica información que el colectivo ya hace pública.
 */
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const destino = join(raiz, 'src/data/opencollective.json');

const API = 'https://api.opencollective.com/graphql/v2';
const COLECTIVO = 'wildfiremesh';

const consulta = `{
  collective(slug: "${COLECTIVO}") {
    name
    currency
    stats {
      totalAmountReceived { value currency }
      totalPaidExpenses { value currency }
      balance { value currency }
    }
    expenses(limit: 50) {
      nodes { id description amount status paidAt }
    }
    transactions(limit: 50) {
      nodes { id description amount { value currency } type createdAt }
    }
  }
}`;

function leerPrevio() {
  if (!existsSync(destino)) {
    return null;
  }
  try {
    return JSON.parse(readFileSync(destino, 'utf8'));
  } catch {
    return null;
  }
}

async function consultar() {
  const controlador = new AbortController();
  const temporizador = setTimeout(() => controlador.abort(), 15000);
  try {
    const respuesta = await fetch(API, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({query: consulta}),
      signal: controlador.signal,
    });
    if (!respuesta.ok) {
      throw new Error(`HTTP ${respuesta.status}`);
    }
    const cuerpo = await respuesta.json();
    if (cuerpo.errors?.length) {
      throw new Error(cuerpo.errors[0].message);
    }
    return cuerpo.data.collective;
  } finally {
    clearTimeout(temporizador);
  }
}

function resumir(colectivo) {
  const stats = colectivo.stats ?? {};
  const enCentavos = (valor) =>
    valor && typeof valor.value === 'number' ? Math.round(valor.value) : null;

  const gastos = (colectivo.expenses?.nodes ?? [])
    .filter((gasto) => gasto.status !== 'REJECTED')
    .map((gasto) => ({
      id: gasto.id,
      descripcion: gasto.description,
      monto: enCentavos({value: gasto.amount}),
      estado: gasto.status,
      fecha: gasto.paidAt,
    }));

  const transacciones = (colectivo.transactions?.nodes ?? []).map((movimiento) => ({
    id: movimiento.id,
    descripcion: movimiento.description,
    monto: movimiento.amount?.value ?? null,
    tipo: movimiento.type,
    fecha: movimiento.createdAt,
  }));

  const ultimaTransaccion = transacciones
    .map((movimiento) => movimiento.fecha)
    .filter(Boolean)
    .sort()
    .pop();

  return {
    colectivo: colectivo.name,
    slug: COLECTIVO,
    moneda: colectivo.currency,
    actualizado: new Date().toISOString(),
    totales: {
      recibido: enCentavos(stats.totalAmountReceived),
      gastado: enCentavos(stats.totalPaidExpenses),
      balance: enCentavos(stats.balance),
    },
    conteo: {
      gastos: gastos.length,
      transacciones: transacciones.length,
    },
    ultimaTransaccion: ultimaTransaccion ?? null,
    gastos,
    transacciones,
  };
}

const previo = leerPrevio();

try {
  const colectivo = await consultar();
  const datos = resumir(colectivo);
  mkdirSync(join(raiz, 'src/data'), {recursive: true});
  writeFileSync(destino, `${JSON.stringify(datos, null, 2)}\n`);
  console.log(
    `opencollective: ${datos.colectivo} — ${datos.conteo.gastos} gastos y ` +
      `${datos.conteo.transacciones} transacciones sincronizados`,
  );
} catch (error) {
  if (previo) {
    console.warn(
      `opencollective: no se pudo consultar la API (${error.message}); ` +
        'se conserva el último dato guardado.',
    );
  } else {
    console.warn(
      `opencollective: no se pudo consultar la API (${error.message}); ` +
        'la página se construye sin los datos del colectivo.',
    );
    mkdirSync(join(raiz, 'src/data'), {recursive: true});
    writeFileSync(
      destino,
      `${JSON.stringify(
        {
          colectivo: 'WildfireMesh',
          slug: COLECTIVO,
          moneda: 'USD',
          actualizado: null,
          totales: {recibido: null, gastado: null, balance: null},
          conteo: {gastos: 0, transacciones: 0},
          ultimaTransaccion: null,
          gastos: [],
          transacciones: [],
        },
        null,
        2,
      )}\n`,
    );
  }
}
