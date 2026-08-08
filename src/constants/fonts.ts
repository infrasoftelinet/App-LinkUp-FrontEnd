export const MONTSERRAT = 1;
export const ROBOTO = 2;
export const PLAYFAIR_DISPLAY = 3;
export const POPPINS = 4;
export const RUFINA = 5;
export const WORK_SANS = 6;
export const ROLEWAY = 7;
export const LORA = 8;
export const NUNITO = 9;
export const ROBOTO_SERIF = 10;
export const GFS_DIDOT = 11;

export const FONTS = {
  [MONTSERRAT]: "Montserrat",
  [ROBOTO]: "Roboto",
  [PLAYFAIR_DISPLAY]: "Playfair Display",
  [POPPINS]: "Poppins",
  [RUFINA]: "Rufina",
  [WORK_SANS]: "Work Sans",
  [ROLEWAY]: "Raleway",
  [LORA]: "Lora",
  [NUNITO]: "Nunito",
  [ROBOTO_SERIF]: "Roboto Serif",
  [GFS_DIDOT]: "GFS Didot",
};

const fontValues = Object.keys(FONTS);
const fontText = Object.values(FONTS);

export const FONT_TYPE_OPTIONS = fontValues.map((c, index) => {
  return {
    value: c,
    text: fontText[index],
  };
});

export const getFontFamily = (fontType: number): string => {
  // @ts-ignore
  return FONTS[fontType];
}
