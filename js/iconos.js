// Sistema visual único de iconos (fase L, 2.59).
//
// Criterio: todo emoji que acompaña a un título, botón, celda, indicador o
// estado es un ICONO y se pinta como SVG lineal (trazo 2, currentColor,
// aria-hidden), igual que la navegación Hoy · Entrena · Nutre · Evoluciona.
// El texto sigue diciendo lo mismo: el icono nunca es la única información.
//
// Se conserva como contenido expresivo, no como icono: el avatar que elige
// cada persona, las caras de valoración de la sesión (fácil/bien/duro), el
// texto libre del coach y de la IA, y las marcas ®/™ de los catálogos.
// Los datos guardados con un emoji en su campo `icono` (recetas propias,
// suplementos, historial) se convierten al pintar con icoDe(): no se toca
// ningún dato del usuario.
//
// Sin librerías externas: reutiliza el set lineal que ya existía en
// avatares.js (Lucide, ISC) y añade los trazos que faltaban en el mismo
// estilo. Un solo sitio: si hace falta un icono nuevo, se añade aquí.
import { ICONOS_AVATAR } from './avatares.js';

const TRAZOS = {
  // Trazos propios en el mismo estilo lineal (24×24, trazo 2).
  'fuego': ICONOS_AVATAR.flame,
  'aviso': '<path d="M12 3 2.5 20h19z"/><path d="M12 9.5V14M12 17h.01"/>',
  'hecho': '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5.5"/>',
  'pesas': '<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>',
  'comida': '<path d="M6 3v7a2 2 0 0 0 2 2v9M6 3v4M10 3v4M8 3v18" transform="translate(-1 0)"/><path d="M17 3c-1.7 1.8-2.5 4.5-2.5 7 0 2 .8 3 2.5 3v8"/>',
  'bascula': '<rect x="4" y="3.5" width="16" height="17" rx="3"/><path d="M9 8.5a3 3 0 0 1 6 0M12 8.5l1.6-1.6"/>',
  'objetivo': '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  'play': '<path d="M7 4.5v15l13-7.5z"/>',
  'pausa': '<path d="M8 5v14M16 5v14"/>',
  'papelera': '<path d="M4 7h16M9 7V4h6v3M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13M10 11v6M14 11v6"/>',
  'entrada': '<path d="M4 8V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v2a2.5 2.5 0 0 0 0 5v2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2a2.5 2.5 0 0 0 0-5z"/><path d="M13 5v2M13 11v2M13 17v2"/>',
  'reloj': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  'lista': '<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4.5" cy="6" r="1" fill="currentColor"/><circle cx="4.5" cy="12" r="1" fill="currentColor"/><circle cx="4.5" cy="18" r="1" fill="currentColor"/>',
  'calendario': '<rect x="3.5" y="5" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  'candado': '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',
  'candado-abierto': '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.8-1.3M12 15v2"/>',
  'grafico': '<path d="M4 4v16h16"/><path d="M8 16v-5M12 16V8M16 16v-8"/>',
  'sube': '<path d="M4 19 9 12l4 3 7-9"/><path d="M15 6h5v5"/>',
  'baja': '<path d="M4 5l5 7 4-3 7 9"/><path d="M15 18h5v-5"/>',
  'proteina': '<path d="M15.5 8.5a5.5 5.5 0 1 0-7 7L14 10a2.1 2.1 0 1 0-3-3z"/><path d="m13 13 5.5 5.5M16 16l2.5-2.5"/>',
  'ensalada': '<path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M7 13c0-2 1.5-3 3-3M12 13c-1-2.5.5-5 3-6 .5 2.5-.5 5-3 6M15 13c.5-1.8 2-3 4-3"/>',
  'musculo': '<path d="M6 21v-6a4 4 0 0 1 4-4h1a5 5 0 0 0 5-5V4a2 2 0 0 1 4 0v3a7 7 0 0 1-7 7h-1"/><path d="M6 21h14M6 15H4v6h2"/>',
  'trofeo': '<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a1 1 0 0 0-1 1c0 2.2 1.8 4 4 4M17 6h3a1 1 0 0 1 1 1c0 2.2-1.8 4-4 4"/>',
  'descargar': '<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',
  'subir': '<path d="M12 15V4M7 8l5-5 5 5M4 20h16"/>',
  'estrella': '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
  'repetir': '<path d="M17 3l3 3-3 3M20 6H8a4 4 0 0 0-4 4M7 21l-3-3 3-3M4 18h12a4 4 0 0 0 4-4"/>',
  'sincronizar': '<path d="M20 12a8 8 0 0 1-14.9 3M4 12a8 8 0 0 1 14.9-3"/><path d="M19 3v4h-4M5 21v-4h4"/>',
  'trigo': ICONOS_AVATAR.wheat,
  'gota': '<path d="M12 3.5c3 4.2 6 7.6 6 11a6 6 0 1 1-12 0c0-3.4 3-6.8 6-11z"/>',
  'running': '<circle cx="14" cy="4.5" r="1.8"/><path d="M13 8l-2.5 3L13 14l1 4M10.5 11L7 13l-2 3M13 14l3 2 1 4M13 8l3 2 3 1"/>',
  'brillo': ICONOS_AVATAR.sparkles,
  'pastilla': '<rect x="3.5" y="8.5" width="17" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="M8.5 8.5l7 7"/>',
  'caja': '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
  'rayo': ICONOS_AVATAR.zap,
  'nube': ICONOS_AVATAR.cloud,
  'lapiz': '<path d="M16.5 4.5l3 3L8 19l-4 1 1-4z"/><path d="m14.5 6.5 3 3"/>',
  'nota': '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h6M9 16h6"/>',
  'buscar': '<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
  'microfono': '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  'camara': '<rect x="3" y="7" width="18" height="13" rx="2.5"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7l1.2-2.5h4.6L15.5 7"/>',
  'luna': ICONOS_AVATAR.moon,
  'sol': ICONOS_AVATAR.sun,
  'cerebro': '<path d="M9 4a3 3 0 0 0-3 3 3.5 3.5 0 0 0-2 6.2A3.5 3.5 0 0 0 7 20a3 3 0 0 0 5-2.2V6a3 3 0 0 0-3-2z"/><path d="M15 4a3 3 0 0 1 3 3 3.5 3.5 0 0 1 2 6.2A3.5 3.5 0 0 1 17 20a3 3 0 0 1-5-2.2"/>',
  'arroz': '<path d="M4 13h16a8 8 0 0 1-16 0z"/><path d="M8 10c0-1.5 1-2 1-3.5M12 10c0-1.5 1-2 1-3.5M16 10c0-1.5 1-2 1-3.5"/>',
  'cuenco': '<path d="M3.5 12h17a8.5 8.5 0 0 1-17 0z"/><path d="M8 8c1-1.5 3-1.5 4 0M13 8c1-1.5 3-1.5 4 0M8 21h8"/>',
  'corona': ICONOS_AVATAR.crown,
  'mas': '<path d="M12 5v14M5 12h14"/>',
  'recibo': '<path d="M6 3h12v18l-2-1.5L14 21l-2-1.5L10 21l-2-1.5L6 21z"/><path d="M9 8h6M9 12h6"/>',
  'fiesta': '<path d="M5 21 8.5 9.5 14.5 15.5z"/><path d="M15 4h.01M19 7h.01M17 11h.01M12 6c1.5-1 3.5-1 5 0M18 3c.5 1.5 0 3-1 4"/>',
  'carrito': '<circle cx="9.5" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M3 4h2.2l2.3 11h10.3l1.7-8H6"/>',
  'puzzle': '<path d="M9 4a2 2 0 1 1 4 0h4a1 1 0 0 1 1 1v4a2 2 0 1 0 0 4v4a1 1 0 0 1-1 1h-4a2 2 0 1 1-4 0H5a1 1 0 0 1-1-1v-4a2 2 0 1 0 0-4V5a1 1 0 0 1 1-1z"/>',
  'robot': '<rect x="5" y="8" width="14" height="11" rx="2.5"/><path d="M12 8V4M9 4h6"/><circle cx="9.5" cy="13" r=".6" fill="currentColor"/><circle cx="14.5" cy="13" r=".6" fill="currentColor"/><path d="M9.5 16.5h5"/>',
  'documento': '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/>',
  'regla': '<rect x="3" y="9" width="18" height="7" rx="1.5"/><path d="M7 9v3M11 9v3M15 9v3"/>',
  'amanecer': '<path d="M5 18a7 7 0 0 1 14 0"/><path d="M12 6V3M5.5 9.5 4 8M18.5 9.5 20 8M3 21h18M12 11v-2"/>',
  'manzana': ICONOS_AVATAR.apple,
  'probeta': '<path d="M10 3h4M11 3v6l-4.5 9A2 2 0 0 0 8.3 21h7.4a2 2 0 0 0 1.8-3L13 9V3"/><path d="M8 15h8"/>',
  'ajustes': '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  'descanso': '<path d="M4 18h16M6 18v-4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"/><path d="M9 8h.01M15 5h.01"/>',
  'ayuda': '<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.3A2.6 2.6 0 0 1 12 7.5c1.4 0 2.5 1 2.5 2.2 0 1.7-2.5 2-2.5 3.8M12 17h.01"/>',
  'personas': '<circle cx="9" cy="8.5" r="3.5"/><path d="M3 20c.8-3 3-4.5 6-4.5s5.2 1.5 6 4.5"/><circle cx="17.5" cy="9.5" r="2.8"/><path d="M16.5 15.6c2.3.2 3.9 1.6 4.5 4.4"/>',
  'persona': '<circle cx="12" cy="8" r="3.8"/><path d="M5 20c1.2-3.2 3.8-4.8 7-4.8s5.8 1.6 7 4.8"/>',
  'correo': '<rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/>',
  'brote': ICONOS_AVATAR.sprout,
  'hoja': ICONOS_AVATAR.leaf,
  'arbol': ICONOS_AVATAR['tree-pine'],
  'ubicacion': '<path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.8"/>',
  'microscopio': '<path d="M10 3v6M7 3h6M11 9a5 5 0 0 0 5 5h2"/><path d="M5 21h14M9 21v-3a3 3 0 0 1 3-3"/>',
  'pescado': ICONOS_AVATAR.fish,
  'escalar': '<path d="m8 20 4-7 3 4 2-3 3 6z"/><circle cx="10" cy="6" r="2.5"/>',
  'caminar': '<circle cx="13" cy="4.5" r="1.8"/><path d="M12 8l-2 4 2.5 3L11 20M10 12l-3 2M12.5 15l3 2 1 3.5M12 8l2.5 2.5L17 12"/>',
  'escudo': '<path d="M12 3l7 2.5V11c0 4.8-3 8.2-7 10-4-1.8-7-5.2-7-10V5.5z"/><path d="m9 11.5 2 2 4-4.5"/>',
  'pierna': '<path d="M9 3v8l2 4v6M9 11l-3 3v7M15 3v18"/>',
  'carpeta': '<path d="M3.5 7a2 2 0 0 1 2-2h4l2 2.5h7a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  'medalla': ICONOS_AVATAR.medal,
  'mantequilla': '<path d="M4 15h16v4H4z"/><path d="M7 15V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6"/>',
  'calculadora': '<rect x="5.5" y="3" width="13" height="18" rx="2"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01"/>',
  'claqueta': '<rect x="3.5" y="9" width="17" height="11" rx="2"/><path d="m4 9 1.5-4.5L20 7l-.5 2M8 5.5 10 9M13 6l2 3"/>',
  'megafono': '<path d="m4 11 14-6v14L4 13z"/><path d="M7 13v5a2 2 0 0 0 4 0v-3.5"/>',
  'buzon': '<path d="M4 13a8 8 0 0 1 16 0v3H4z"/><path d="M4 16v3h16v-3M9 20h6"/>',
  'mano': '<path d="M8 12V6a1.5 1.5 0 0 1 3 0V5a1.5 1.5 0 0 1 3 0v1a1.5 1.5 0 0 1 3 0v6c0 5-2.5 8-6.5 8S5 17 4 13.5L3 10a1.6 1.6 0 0 1 3-1.2z"/>',
  'chat': '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12.5h5"/>',
  'ojo': '<path d="M2.5 12a10.5 10.5 0 0 1 19 0 10.5 10.5 0 0 1-19 0z"/><circle cx="12" cy="12" r="3"/>',
  'bombilla': '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 1 3.5 10.9c-.7.5-1 1.2-1 2.1h-5c0-.9-.3-1.6-1-2.1A6 6 0 0 1 12 3z"/>',
  'meta': '<path d="M5 21V4"/><path d="M5 4h13l-3 4 3 4H5"/>',
  'prohibido': '<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
  'leche': '<path d="M8 3h8l1 4v13a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V7z"/><path d="M7 11h10"/>',
  'sarten': '<circle cx="10" cy="13" r="6.5"/><path d="M15 9.5 21 4"/><circle cx="10" cy="13" r="2.2"/>',
  'vaso': '<path d="M6 3h12l-1.2 17a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8z"/><path d="M6.8 10h10.4"/>',
  'casa': '<path d="m4 11 8-7 8 7"/><path d="M6.5 9.5V20h11V9.5M10 20v-5h4v5"/>',
  'edificio': '<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
  'sofa': '<path d="M6 11V8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3"/><path d="M4 13a2 2 0 0 1 4 0v1h8v-1a2 2 0 0 1 4 0v4H4zM6 20v1M18 20v1"/>',
  'adn': '<path d="M8 3c0 6 8 6 8 12M16 3c0 6-8 6-8 12M8 15c0 3 1.5 4.5 4 6M16 15c0 3-1.5 4.5-4 6M8.5 6h7M8.5 18h7"/>',
  'llave': '<circle cx="8" cy="15" r="4.5"/><path d="m11.2 11.8 8.3-8.3M17 6l3 3M14 9l2.5 2.5"/>',
  'imagen': '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m5 18 5-5 3 3 3-3 3 3"/>',
  'bandeja': '<path d="M4 13h5l2 3h2l2-3h5v6H4z"/><path d="M12 4v6M8.5 7 12 10.5 15.5 7"/>',
  'campana': '<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
  'sos': '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5h.01"/>',
  'nuevo': '<path d="M12 3l2 5 5 .7-3.7 3.5.9 5.1L12 14.8l-4.2 2.5.9-5.1L5 8.7 10 8z"/><path d="M19 3v4M21 5h-4"/>',
  'viento': '<path d="M3 8h9a3 3 0 1 0-3-3M2 12h14a3 3 0 1 1-3 3M3 16h6"/>',
  'corazon': '<path d="M12 20.5S4 15.5 4 9.8A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8c0 5.7-8 10.7-8 10.7z"/>',
  'cocina': '<path d="M7 3v18M7 3c-2 2-2 6 0 8 2-2 2-6 0-8zM17 3c-2.5 3-2.5 7 0 9v9"/>',
  'paleta': '<circle cx="12" cy="12" r="9"/><circle cx="8.5" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="7.5" r="1" fill="currentColor"/><circle cx="15.5" cy="10" r="1" fill="currentColor"/><path d="M12 21c-1 0-1.5-1-1-2 .4-.8 1.5-1 2.5-1H17a4 4 0 0 0 4-4"/>',
  'aguacate': '<path d="M12 3c3.5 0 6 4.5 6 9.5A6 6 0 0 1 6 12.5C6 7.5 8.5 3 12 3z"/><circle cx="12" cy="15" r="2.5"/>',
  'pollo': '<path d="M15.5 8.5a5.5 5.5 0 1 0-7 7L14 10a2.1 2.1 0 1 0-3-3z"/><path d="m13 13 5.5 5.5M16 16l2.5-2.5"/>',
  'sandwich': '<path d="m4 10 8-5 8 5-8 4z"/><path d="M4 14l8 4 8-4M4 10v4M20 10v4"/>',
  'wrap': '<path d="M5 5a7 7 0 1 1 14 0v13a1.5 1.5 0 0 1-3 0V8M5 5v13a1.5 1.5 0 0 0 3 0"/>',
  'pera': '<path d="M12 8c3 0 5.5 3 5.5 6.5A5.5 5.5 0 0 1 6.5 14.5C6.5 11 9 8 12 8z"/><path d="M12 8V5c0-1 .8-2 2-2"/>',
  'gluteo': '<path d="M7 4v9a5 5 0 0 0 10 0V4"/><path d="M12 4v9"/>',
  'pasos': '<path d="M7 4.5c1.7 0 2.5 1.8 2.5 4S8.7 12 7 12 4.5 10.2 4.5 8.5 5.3 4.5 7 4.5z"/><path d="M16.5 11c1.7 0 2.5 1.8 2.5 4s-.8 3.5-2.5 3.5S14 16.7 14 15s.8-4 2.5-4z"/>',
  'alarma': '<path d="M12 3 2.5 20h19z"/><path d="M12 9.5V14M12 17h.01"/>',
  'info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  'flecha': '<path d="M4 12h15M14 6l6 6-6 6"/>',
  'intercambio': '<path d="M7 4 3.5 7.5 7 11M3.5 7.5H17M17 13l3.5 3.5L17 20M20.5 16.5H7"/>',
  'brujula': ICONOS_AVATAR.compass,
  'guardar': '<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  'enviar': '<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5z"/>',
  'abajo': '<path d="M12 4v13M6 12l6 6 6-6"/>',
  'pulmones': '<path d="M12 4v6M12 10c-1.5 0-2.5-1-3-2.5C7.5 5 5 6 4.5 9L4 16a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3zM12 10c1.5 0 2.5-1 3-2.5C16.5 5 19 6 19.5 9L20 16a3 3 0 0 1-3 3h-2a3 3 0 0 1-3-3z"/>',
  'carretera': '<path d="M6 21 10 3M18 21 14 3M12 18v-2.5M12 12V9.5M12 6V4"/>',
  'dados': '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="8.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1.1" fill="currentColor"/><circle cx="15.5" cy="8.5" r="1.1" fill="currentColor"/><circle cx="8.5" cy="15.5" r="1.1" fill="currentColor"/>',
  'termometro': '<path d="M10 4a2 2 0 0 1 4 0v9.3a4.5 4.5 0 1 1-4 0z"/><circle cx="12" cy="17.5" r="1.6"/>',
  'montana': ICONOS_AVATAR.mountain,
  'caracol': '<path d="M4 19h13a4 4 0 0 0 0-8h-1"/><circle cx="11" cy="13" r="5"/><path d="M11 13a2 2 0 1 0 2 2M17 11l2-4M20 11l1.5-3.5"/>',
  'pin': '<path d="M9 4h6l-1 7 3 3H7l3-3z"/><path d="M12 14v7"/>',
  'libro': '<path d="M5 4h13v16H5z"/><path d="M5 4v16M9 8h6"/>',
  'escuadra': '<path d="M5 4v15h15z"/><path d="M9 15h6"/>',
  'caja-herramientas': '<rect x="3.5" y="8" width="17" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2M3.5 13h17"/>',
  'puerta': '<rect x="6" y="3" width="12" height="18" rx="1.5"/><circle cx="15" cy="12" r="1" fill="currentColor"/>',
  'cohete': '<path d="M12 3c3 2 4.5 5.5 4.5 9l-4.5 4.5L7.5 12C7.5 8.5 9 5 12 3z"/><circle cx="12" cy="9" r="1.8"/><path d="M7.5 12 4 16l3.5-.5M16.5 12 20 16l-3.5-.5M10 19c.5 1.2 3.5 1.2 4 0"/>',
};

// Emoji histórico (datos y catálogos) → icono lineal. Sin emoji nuevo en la
// interfaz: los campos `icono` nuevos guardan directamente el nombre.
export const EMOJI_A_ICONO = {
  '🔥': 'fuego', '⚠️': 'aviso', '⚠': 'aviso', '🚨': 'alarma', '⛔': 'prohibido',
  '✅': 'hecho', '✔': 'hecho', '🏋️': 'pesas', '🏋️‍♀️': 'pesas', '🍽️': 'comida',
  '⚖️': 'bascula', '🎯': 'objetivo', '▶': 'play', '🗑️': 'papelera', '🗑': 'papelera',
  '🎟️': 'entrada', '⏱': 'reloj', '⏱️': 'reloj', '📋': 'lista', '🗓️': 'calendario',
  '📅': 'calendario', '🔒': 'candado', '🔓': 'candado-abierto', '📈': 'sube', '📉': 'baja',
  '🥩': 'proteina', '🥗': 'ensalada', '💪': 'musculo', '🏆': 'trofeo', '🥇': 'medalla',
  '⬇️': 'descargar', '⬆️': 'subir', '⭐': 'estrella', '🌟': 'estrella', '🔁': 'repetir',
  '🔄': 'sincronizar', '🌾': 'trigo', '💧': 'gota', '🏃': 'running', '🏃‍♂️': 'running',
  '✨': 'brillo', '📊': 'grafico', '💊': 'pastilla', '📦': 'caja', '⚡': 'rayo',
  '☁️': 'nube', '✏️': 'lapiz', '📝': 'nota', '🔎': 'buscar', '🔍': 'buscar',
  '📷': 'camara', '📸': 'camara', '🌙': 'luna', '☀️': 'sol', '🧠': 'cerebro',
  '🍚': 'arroz', '🥣': 'cuenco', '👑': 'corona', '➕': 'mas', '🧾': 'recibo',
  '🎉': 'fiesta', '🛒': 'carrito', '🧩': 'puzzle', '🤖': 'robot', '📄': 'documento',
  '📏': 'regla', '🌅': 'amanecer', '🍎': 'manzana', '🧪': 'probeta', '⚙️': 'ajustes',
  '💤': 'descanso', '😴': 'descanso', '❓': 'ayuda', '❔': 'ayuda', '👥': 'personas',
  '✉️': 'correo', '🌱': 'brote', '🌿': 'hoja', '🍃': 'hoja', '🌳': 'arbol',
  '📍': 'ubicacion', '🔬': 'microscopio', '🐟': 'pescado', '🧗': 'escalar',
  '🚶': 'caminar', '🛡️': 'escudo', '🦵': 'pierna', '🦶': 'pasos', '👟': 'pasos',
  '🗂️': 'carpeta', '🏅': 'medalla', '🧈': 'mantequilla', '🧮': 'calculadora',
  '🎬': 'claqueta', '📢': 'megafono', '📣': 'megafono', '📭': 'buzon', '🙋': 'mano',
  '💬': 'chat', '👀': 'ojo', '💡': 'bombilla', '🏁': 'meta', '🚫': 'prohibido',
  '🥛': 'leche', '🍳': 'sarten', '🥤': 'vaso', '🏠': 'casa', '🏢': 'edificio',
  '🛋️': 'sofa', '🧬': 'adn', '🔑': 'llave', '🖼️': 'imagen', '📥': 'bandeja',
  '🔔': 'campana', '🙌': 'mano', '🆘': 'sos', '🆕': 'nuevo', '🌬️': 'viento',
  '👋': 'mano', '⏫': 'subir', '⏬': 'abajo', '😮‍💨': 'descanso', '🍗': 'pollo',
  '❤️': 'corazon', '❤': 'corazon', '💚': 'corazon', '👩‍🍳': 'cocina', '🎨': 'paleta',
  '🥑': 'aguacate', '🍑': 'gluteo', '🫸': 'musculo', '🚣': 'pesas', '🤷': 'musculo',
  '🧱': 'objetivo', '✊': 'musculo', '🦾': 'musculo', '📌': 'pin', '📖': 'libro',
  '📐': 'escuadra', '🧰': 'caja-herramientas', '🚪': 'puerta', '🙈': 'ojo',
  '🧭': 'brujula', '✋': 'mano', '💾': 'guardar', '🕘': 'reloj', '📤': 'enviar',
  '👇': 'abajo', '🫁': 'pulmones', '🛣️': 'carretera', '🎲': 'dados',
  '🌡️': 'termometro', '⛰️': 'montana', '↗️': 'sube', 'ℹ️': 'info', '➡️': 'flecha',
  '🐌': 'caracol', '🟢': 'info', '🔷': 'info', '🟠': 'info', '🔀': 'intercambio',
  '🥪': 'sandwich', '🌯': 'wrap', '🌮': 'wrap', '🦃': 'pollo', '🍐': 'pera',
  '🚀': 'cohete', '💎': 'estrella', '🍀': 'hoja', '🎮': 'objetivo', '🎧': 'chat',
  '🔶': 'info', '🤸': 'musculo', '✍️': 'lapiz', '↩': 'flecha', '↔': 'intercambio',
};

// SVG lineal de un icono por nombre. Tamaño por CSS (.ico-svg); el color lo
// pone el contexto (currentColor), nunca es la única información.
export const ico = (nombre, clase = '') => {
  const trazo = TRAZOS[nombre] || ICONOS_AVATAR[nombre];
  if (!trazo) return '';
  return `<svg class="ico-svg${clase ? ' ' + clase : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${trazo}</svg>`;
};

// Convierte lo que traiga un campo `icono` (nombre nuevo, emoji guardado en
// datos antiguos o SVG ya construido) en el icono lineal. Si es texto que no
// es icono (avatar elegido, cara de valoración), se devuelve tal cual.
export const icoDe = (valor, clase = '') => {
  if (!valor || typeof valor !== 'string') return '';
  if (valor.trimStart().startsWith('<svg')) return valor;
  if (TRAZOS[valor] || ICONOS_AVATAR[valor]) return ico(valor, clase);
  const nombre = EMOJI_A_ICONO[valor] || EMOJI_A_ICONO[valor.replace(/️/g, '')];
  return nombre ? ico(nombre, clase) : valor;
};

export const esIcono = valor => !!valor && typeof valor === 'string'
  && (valor.trimStart().startsWith('<svg') || !!TRAZOS[valor] || !!ICONOS_AVATAR[valor] || !!EMOJI_A_ICONO[valor]);
