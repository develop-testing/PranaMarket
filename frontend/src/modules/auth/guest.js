import { validate_email } from '@/modules/email.js'

const INVALID_CREDS = "Некорректные email или пароль. Пароль должен содержать только латинские символы и цифры, длинной от 4 до 16 символов. Почта должна содержать @ и . "

export class Guest {
  constructor(eml, pswd) {
    this.email = eml
    this.password = pswd
  }
}

export const validate_password = (vl) => /^[a-zA-Z0-9]{4,16}$/.test(vl)

export const mk_guest = (eml, pswd) => {
  if (!validate_email(eml) || !validate_password(pswd))
    return {ok: false, error: INVALID_CREDS}

  return {ok: true, guest: new Guest(eml, pswd)}
}
