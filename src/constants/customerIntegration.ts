export const CUSTOMER_INTEGRATION_LOCATEL = 1;
export const CUSTOMER_INTEGRATION_LOYALTY = 2;


export const ERROR_CODE_EMAIL_EXIST = 43;
export const ERROR_CODE_DNI_EXIST = 3;

export interface ErrorCode {
  [key: number]: string;
}

export const ERROR_CODE: ErrorCode = {
    [ERROR_CODE_EMAIL_EXIST]: "Cinéfilo, tu correo ya se encuentra registrado, por favor inicia sesión.",
    [ERROR_CODE_DNI_EXIST]: "Cinéfilo, tu número de cédula ya se encuentra registrada, por favor inicia sesión."
  }