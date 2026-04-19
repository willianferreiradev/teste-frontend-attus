import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { User } from '@nx-attus/data-access-users';
import { cpfValidator, phoneValidator } from '@nx-attus/util-validators';
import { NgxMaskDirective } from 'ngx-mask';

@Component({
  selector: 'lib-user-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    NgxMaskDirective,
  ],
  templateUrl: './user-form.html',
  styleUrl: './user-form.scss',
})
export class UserForm {
  private readonly fb = inject(FormBuilder);

  user = input<User | null>(null);
  saved = output<Partial<User>>();

  form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    cpf: ['', [Validators.required, cpfValidator]],
    phone: ['', [Validators.required, phoneValidator]],
    phoneType: ['celular', Validators.required],
  });

  ngOnInit() {
    if (this.user()) {
      this.form.patchValue(this.user()!);
    }
  }

  submit() {
    if (this.form.valid) {
      this.saved.emit(this.form.value as Partial<User>);
    }
  }

  getErrorMessage(controlName: string): string {
    const control = this.form.get(controlName);

    if (!control || !control.errors) return '';

    const firstErrorKey = Object.keys(control.errors)[0];

    const messages: { [key: string]: string } = {
      required: 'Este campo é obrigatório',
      email: 'E-mail inválido',
      mask: 'Formato incompleto',
      minlength: `Mínimo de ${control.errors['minlength']?.requiredLength} caracteres`,
      cpf: 'CPF inválido',
    };

    return messages[firstErrorKey] || 'Campo inválido';
  }

  get phoneMask(): string {
    return this.form.get('phoneType')?.value === 'celular'
      ? '(00) 00000-0000'
      : '(00) 0000-0000';
  }
}
