import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { User } from '@nx-attus/data-access-users';
import { cpfValidator, phoneValidator } from '@nx-attus/util-validators';

@Component({
  selector: 'lib-user-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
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
}
