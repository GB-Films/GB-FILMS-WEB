export const idiomas = [
  { id: 'es', nombre: 'Español', locale: 'es_AR' },
  { id: 'en', nombre: 'English', locale: 'en_US' },
  { id: 'pt', nombre: 'Português', locale: 'pt_BR' },
  { id: 'fr', nombre: 'Français', locale: 'fr_FR' },
  { id: 'it', nombre: 'Italiano', locale: 'it_IT' },
] as const;

export type Idioma = typeof idiomas[number]['id'];
export type Traduccion = readonly [string, string, string, string, string];
const base = import.meta.env.BASE_URL;

export function rutas(url: URL) {
  const ruta = url.pathname.slice(base.length);
  const actual = idiomas.find(i => ruta.startsWith(i.id + '/')) ?? idiomas[0];
  const pagina = (actual.id === 'es' ? ruta : ruta.slice(3)).replace(/^404\/?$/, '404.html');
  const inicio = (id: Idioma) => base + (id === 'es' ? '' : id + '/');
  const alternativa = (id: Idioma) => inicio(id) + (pagina === '404.html' ? (id === 'es' ? '404.html' : '404/') : pagina);
  return { actual, home: inicio(actual.id), alternativa };
}

export function elegir(fila: Traduccion, id: string) {
  return fila[idiomas.findIndex(i => i.id === id)] ?? fila[0];
}
