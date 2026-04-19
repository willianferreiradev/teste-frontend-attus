import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { User } from '@nx-attus/data-access-users';
import { UserForm } from '../user-form/user-form';

export interface UserModalData {
  user: User | null;
}

@Component({
  selector: 'lib-user-modal',
  standalone: true,
  imports: [MatDialogModule, UserForm],
  templateUrl: './user-modal.html',
  styleUrl: './user-modal.scss',
})
export class UserModal {
  readonly dialogRef = inject(MatDialogRef<UserModal>);
  readonly data = inject<UserModalData>(MAT_DIALOG_DATA);

  onSaved(user: Partial<User>) {
    this.dialogRef.close(user);
  }
}
