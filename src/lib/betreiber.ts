import daten from '../data/betreiber.json';
export const b = daten;
export const name = b.firma.trim() || 'Dachgeschossausbau Hamburg';
export const tel = b.telefon.replace(/[\s()-]/g,'').replace(/^00/,'+').replace(/^0/,'+49');
