import { AbstractControl, ValidationErrors } from '@angular/forms';

export function cpfValidator(
  control: AbstractControl,
): ValidationErrors | null {
  const cpf = control.value?.replace(/\D/g, '');
  if (!cpf || cpf.length !== 11 || /^(\d)\1+$/.test(cpf)) {
    return { cpf: true };
  }
  const calc = (mod: number) =>
    cpf
      .slice(0, mod - 1)
      .split('')
      .reduce((acc: number, v: string, i: number) => acc + +v * (mod - i), 0);
  const d1 = ((calc(10) * 10) % 11) % 10;
  const d2 = ((calc(11) * 10) % 11) % 10;
  return d1 === +cpf[9] && d2 === +cpf[10] ? null : { cpf: true };
}

export function phoneValidator(
  control: AbstractControl,
): ValidationErrors | null {
  const phone = control.value?.replace(/\D/g, '');
  const valid = phone?.length === 10 || phone?.length === 11;
  return valid ? null : { phone: true };
}
