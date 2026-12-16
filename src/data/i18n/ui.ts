import type { Traduccion } from '../idiomas';

// Español, inglés, portugués, francés e italiano.
export const ui = [
  ["Cambiar color de GB Films", "Change GB Films color", "Mudar a cor da GB Films", "Changer la couleur de GB Films", "Cambia colore di GB Films"],
  ["Actual", "Current", "Atual", "Couleur actuelle", "Attuale"],
  ["amarillo", "yellow", "amarelo", "jaune", "giallo"],
  ["rojo", "red", "vermelho", "rouge", "rosso"],
  ["naranja", "orange", "laranja", "orange", "arancione"],
  ["verde flúor", "neon green", "verde neon", "vert fluo", "verde fluo"],
  ["rosa Bani", "Bani pink", "rosa Bani", "rose Bani", "rosa Bani"],
  ["azul cian", "cyan", "ciano", "cyan", "ciano"],
  ["blanco", "white", "branco", "blanc", "bianco"],
  ["Solo imagen", "Image only", "Só imagem", "Image seule", "Solo immagine"],
  ["Ver trabajo", "View project", "Ver trabalho", "Voir le projet", "Vedi progetto"],
  ["de", "of", "de", "sur", "di"],
  ["Reproductor de", "Player for", "Player de", "Lecteur de", "Lettore di"],
  ["Reproducir", "Play", "Reproduzir", "Lire", "Riproduci"],
  ["Posición del video", "Video position", "Posição do vídeo", "Position dans la vidéo", "Posizione del video"],
  ["Silenciar", "Mute", "Silenciar", "Couper le son", "Disattiva audio"],
  ["Activar sonido", "Unmute", "Ativar som", "Activer le son", "Attiva audio"],
  ["Pantalla completa", "Full screen", "Tela cheia", "Plein écran", "Schermo intero"],
  ["Salir de pantalla completa", "Exit full screen", "Sair da tela cheia", "Quitter le plein écran", "Esci da schermo intero"],
  ["Pausar", "Pause", "Pausar", "Mettre en pause", "Pausa"],
  ["No se pudo cargar el video.", "The video couldn’t load.", "Não foi possível carregar o vídeo.", "Impossible de charger la vidéo.", "Impossibile caricare il video."],
  ["Trabajo de GB Films", "A GB Films project", "Projeto da GB Films", "Projet de GB Films", "Progetto di GB Films"],
  ["pieza", "project", "trabalho", "projet", "progetto"],
  ["piezas", "projects", "trabalhos", "projets", "progetti"],
] as const satisfies readonly Traduccion[];
