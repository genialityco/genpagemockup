/**
 * El distintivo de cada producto: su escena, el peso de cada figura
 * [cuadrado, triángulo, círculo] y la manera en que entra.
 * Una página abre con una sola escena.
 */
import hilo from '@/assets/arte/hilo.webp';
import domino from '@/assets/arte/domino.webp';
import llave from '@/assets/arte/llave.webp';
import escucha from '@/assets/arte/escucha.webp';
import escalones from '@/assets/arte/escalones.webp';
import telescopio from '@/assets/arte/telescopio.webp';
import vuelo from '@/assets/arte/vuelo.webp';
import latas from '@/assets/arte/latas.webp';
import bufanda from '@/assets/arte/bufanda.webp';
import globos from '@/assets/arte/globos.webp';
import puerta from '@/assets/arte/puerta.webp';
import type { ImageMetadata } from 'astro';

export type Entrada = 'ruido' | 'fila' | 'giro' | 'ondas' | 'abajo' | 'lejos' | 'arriba' | 'lados' | 'viento' | 'calma';
export interface Escena { imagen: ImageMetadata; figuras: [number, number, number]; entrada: Entrada; alt: string }

export const escenas = {
  geniality: { imagen: hilo, figuras: [4, 3, 4], entrada: 'ruido', alt: 'Una persona saca un hilo naranja de una maraña' },
  'gen-on': { imagen: domino, figuras: [8, 1, 2], entrada: 'fila', alt: 'Un niño empuja una ficha pequeña y al final espera una ficha naranja enorme' },
  'gen-oma': { imagen: llave, figuras: [6, 1, 5], entrada: 'giro', alt: 'Una persona le da cuerda a un búho con una llave naranja' },
  'gen-live': { imagen: escucha, figuras: [1, 1, 8], entrada: 'ondas', alt: 'Un niño escucha por una lata unida a un hilo naranja' },
  'gen-campus': { imagen: escalones, figuras: [7, 4, 1], entrada: 'abajo', alt: 'Una persona, en lo alto de unos escalones, lanza un avión de papel naranja' },
  'gen-posters': { imagen: telescopio, figuras: [2, 5, 4], entrada: 'lejos', alt: 'Una persona mira por un telescopio hacia una estrella naranja' },
  'gen-lab': { imagen: vuelo, figuras: [3, 5, 3], entrada: 'arriba', alt: 'Un búho levanta vuelo mientras un niño lo despide' },
  magnetic: { imagen: latas, figuras: [2, 2, 7], entrada: 'lados', alt: 'Una niña y un niño conversan con dos latas unidas por un hilo naranja' },
  kinemo: { imagen: bufanda, figuras: [1, 8, 2], entrada: 'viento', alt: 'Una niña abre los brazos y el viento mueve su bufanda naranja' },
  comunicacion: { imagen: globos, figuras: [2, 1, 8], entrada: 'ruido', alt: 'Entre muchos globos de diálogo iguales, un niño alcanza uno naranja con una red' },
  asambleas: { imagen: puerta, figuras: [8, 1, 2], entrada: 'calma', alt: 'Un niño, de rodillas, pasa un sobre naranja por debajo de una puerta muy grande' },
} satisfies Record<string, Escena>;

export type EscenaId = keyof typeof escenas;
