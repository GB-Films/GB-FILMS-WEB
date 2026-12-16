import { elegir } from './idiomas';
import { ui } from './i18n/ui';

type Clave = typeof ui[number][0];

export function interfaz(clave: Clave) {
  const fila = ui.find(f => f[0] === clave)!;
  return elegir(fila, document.documentElement.lang);
}
