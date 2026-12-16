import { elegir, rutas, type Traduccion } from './idiomas';
import { general } from './i18n/general';
import { portada } from './i18n/portada';
import { ficcion } from './i18n/ficcion';
import { noku } from './i18n/noku';
import { ui } from './i18n/ui';

const catalogo = new Map<string, Traduccion>();
for (const fila of [...general, ...portada, ...ficcion, ...noku, ...ui]) {
  catalogo.set(fila[0], fila);
}

// Solo se traducen los campos editoriales. Nunca se procesan marcas, títulos ni nombres.
export function textos(url: URL) {
  const ruta = rutas(url);
  const t = (clave: string) => {
    const fila = catalogo.get(clave);
    if (!fila) throw new Error('Falta traducción de «' + clave + '»');
    return elegir(fila, ruta.actual.id);
  };
  return { ...ruta, t };
}
