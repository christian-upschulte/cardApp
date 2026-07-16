export interface SymbolDef {
  name: string
  svg: string  // full SVG content (viewBox="0 0 24 24")
}

export const SYMBOL_LIBRARY: Record<string, SymbolDef> = {
  star: {
    name: 'Star',
    svg: '<polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"/>',
  },
  shield: {
    name: 'Shield',
    svg: '<path d="M12 2L4 5v6c0 5.25 3.4 10.15 8 11.97C16.6 21.15 20 16.25 20 11V5l-8-3z"/>',
  },
  sword: {
    name: 'Sword',
    svg: '<path d="M14.5 2.5l7 7-10 10-2-2 8-8-5-5-8 8-2-2 10-10zm-9 13l-3 3 1.5 1.5 3-3-1.5-1.5z"/><path d="M5 19l-3 3"/>',
  },
  fire: {
    name: 'Fire',
    svg: '<path d="M12 2C9 7 6 9 6 13a6 6 0 0012 0c0-4-3-6-6-11zm0 16a4 4 0 01-4-4c0-2 1-3.5 2.5-5C11 11 12 13 12 15a2 2 0 004 0c0-1.5-.8-3-2-4 1.5 1 3 3 3 5a4 4 0 01-4 4-4 4 0 01-1 0z"/>',
  },
  water: {
    name: 'Water',
    svg: '<path d="M12 2.69l5.66 5.66a8 8 0 11-11.31 0z"/>',
  },
  leaf: {
    name: 'Leaf',
    svg: '<path d="M17 8C8 10 5.9 16.17 3.82 22l1.71.66L7 20c.97.32 1.94.66 2.91.99C14 22.38 19 19.14 21 15c-2.83 2-5.91 2.82-9 2.73C13.79 13.8 17 8 17 8z"/>',
  },
  lightning: {
    name: 'Lightning',
    svg: '<polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/>',
  },
  skull: {
    name: 'Skull',
    svg: '<path d="M12 2a7 7 0 00-7 7c0 2.43 1.23 4.57 3.1 5.84L8 17h8l-.1-2.16A7 7 0 0019 9a7 7 0 00-7-7zM9 9a1 1 0 110 2 1 1 0 010-2zm6 0a1 1 0 110 2 1 1 0 010-2zm-6 8v2h6v-2H9z"/>',
  },
  crown: {
    name: 'Crown',
    svg: '<path d="M3 18h18v2H3zM3 6l4 5 5-7 5 7 4-5v10H3V6z"/>',
  },
  sun: {
    name: 'Sun',
    svg: '<circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>',
  },
  moon: {
    name: 'Moon',
    svg: '<path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>',
  },
  eye: {
    name: 'Eye',
    svg: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  },
  mountain: {
    name: 'Mountain',
    svg: '<path d="M3 20l6.5-13 4 8 2.5-5 5 10H3z"/>',
  },
  wave: {
    name: 'Wave',
    svg: '<path d="M2 6c.6.5 1.2 1 2 1 1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1c.8 0 1.4-.5 2-1M2 12c.6.5 1.2 1 2 1 1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1c.8 0 1.4-.5 2-1M2 18c.6.5 1.2 1 2 1 1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1c.8 0 1.4-.5 2-1"/>',
  },
  gem: {
    name: 'Gem',
    svg: '<path d="M6 2l-6 7 12 13L24 9l-6-7H6zM3.5 9L6 4.5h12L20.5 9H3.5z"/>',
  },
  feather: {
    name: 'Feather',
    svg: '<path d="M20.24 12.24a6 6 0 00-8.49-8.49L5 10.5V19h8.5l6.74-6.76zM16 8L2 22M17.5 15H9"/>',
  },
  fist: {
    name: 'Fist',
    svg: '<path d="M18 11V7a2 2 0 00-2-2v0a2 2 0 00-2 2v0M14 9V5a2 2 0 00-2-2v0a2 2 0 00-2 2v5M10 9.5V9a2 2 0 00-2-2v0a2 2 0 00-2 2v6.5c0 3.59 2.91 6.5 6.5 6.5h.5a5 5 0 005-5v-5a2 2 0 00-2-2v0a2 2 0 00-2 2v1"/>',
  },
  dragon: {
    name: 'Dragon',
    svg: '<path d="M8 3c-1.5 2-2 4-2 6 0 3 2 5 4 6l2-3c-1-.5-2-1.5-2-3 0-1 .5-2 1-3L8 3zM16 3c1.5 2 2 4 2 6 0 3-2 5-4 6l-2-3c1-.5 2-1.5 2-3 0-1-.5-2-1-3L16 3zM8 18c0 1.5 1.5 3 4 3s4-1.5 4-3c0-1-1-2-2-2.5C13 18 12 19 12 19s-1-1-2-1.5C9 18 8 19 8 18z"/>',
  },
}

export const SYMBOL_IDS = Object.keys(SYMBOL_LIBRARY) as (keyof typeof SYMBOL_LIBRARY)[]

export function renderSymbolSvg(
  symbolId: string,
  customUrl: string | undefined,
  sizePx: number,
  color: string
): string {
  if (symbolId === 'custom' && customUrl) {
    return `<image href="${customUrl}" width="${sizePx}" height="${sizePx}" />`
  }
  const def = SYMBOL_LIBRARY[symbolId]
  if (!def) return ''
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${sizePx}" height="${sizePx}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${def.svg}</svg>`
}
