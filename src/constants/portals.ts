import { SelectOptionsProp } from './../types/propsInputTypes';

export const BACKGROUND_TYPES = {
  COLOR: 1,
  IMAGE: 2
}

export const FREQUENCY_ALWAYS = 0;
export const FREQUENCY_EVERY_TWO_WEEKS = 2;
export const FREQUENCY_EVERY_FOUR_WEEKS = 4;
export const FREQUENCY_EVERY_SIX_WEEKS = 6;
export const FREQUENCY_EVERY_EIGHT_WEEKS = 8;
export const FREQUENCY_EVERY_TEN_WEEKS = 10;
export const FREQUENCY_EVERY_TWELVE_WEEKS = 12;


export const PRESENTATION_FREQUENCY_OPTIONS: SelectOptionsProp = [
  { value: 0, text: "Presentar siempre" },
  { value: 2, text: "Cada 2 semanas" },
  { value: 4, text: "Cada 4 semanas" },
  { value: 6, text: "Cada 6 semanas" },
  { value: 8, text: "Cada 8 semanas" },
  { value: 10, text: "Cada 10 semanas" },
  { value: 12, text: "Cada 12 semanas" },
]; 