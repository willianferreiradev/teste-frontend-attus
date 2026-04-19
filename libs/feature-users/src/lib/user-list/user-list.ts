import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { debounceTime, distinctUntilChanged, switchMap, tap } from 'rxjs';
import { User, UsersService, UsersStore } from '@nx-attus/data-access-users';
import { Loading, UserCard } from '@nx-attus/ui';
import { UserModal, UserModalData } from '../user-modal/user-modal';
import { AuthService } from '@nx-attus/auth';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'lib-user-list',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatListModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatPaginatorModule,
    UserCard,
    Loading,
  ],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList implements OnInit {
  readonly store = inject(UsersStore);
  private readonly dialog = inject(MatDialog);
  private readonly service = inject(UsersService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly auth = inject(AuthService);

  searchControl = new FormControl('');

  ngOnInit() {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((name) => {
        this.store.setNameFilter(name ?? '');
      });
  }

  onPageChange(event: PageEvent) {
    this.store.setPage(event.pageIndex + 1);
    this.store.filter.update((f) => ({ ...f, perPage: event.pageSize }));
  }

  openModal(user: User | null) {
    const dialogRef = this.dialog.open<UserModal, UserModalData, Partial<User>>(
      UserModal,
      { data: { user } },
    );

    dialogRef
      .afterClosed()
      .pipe(
        switchMap((result) => {
          if (!result) return [];
          if (user) {
            return this.service
              .updateUser(user.id, result)
              .pipe(tap((updated) => this.store.updateUser(updated)));
          }
          return this.service
            .createUser(result as Omit<User, 'id'>)
            .pipe(tap((created) => this.store.addUser(created)));
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  logout() {
    this.auth.logout();
  }
}
