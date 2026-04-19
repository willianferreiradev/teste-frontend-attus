import { computed, inject, Injectable, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { toObservable } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, switchMap, tap } from 'rxjs';
import { UserFilter, User } from './user.model';
import { UsersService } from './users.service';

@Injectable({ providedIn: 'root' })
export class UsersStore {
  private readonly service = inject(UsersService);

  readonly users = signal<User[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);
  readonly totalItems = signal(0);
  readonly filter = signal<UserFilter>({ page: 1, perPage: 5 });

  readonly totalPages = computed(() =>
    Math.ceil(this.totalItems() / this.filter().perPage),
  );

  constructor() {
    toObservable(this.filter)
      .pipe(
        tap(() => {
          this.loading.set(true);
          this.error.set(null);
        }),
        switchMap((f) =>
          this.service.getUsers(f).pipe(
            catchError(() => {
              this.error.set('Erro ao carregar usuários.');
              this.loading.set(false);
              return EMPTY;
            }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((res) => {
        this.users.set(res.data);
        this.totalItems.set(res.items);
        this.loading.set(false);
      });
  }

  setPage(page: number) {
    this.filter.update((f) => ({ ...f, page }));
  }

  setNameFilter(name: string) {
    this.filter.update((f) => ({ ...f, name: name || undefined, page: 1 }));
  }

  addUser(user: User) {
    this.users.update((list) => [user, ...list]);
    this.totalItems.update((t) => t + 1);
  }

  updateUser(updated: User) {
    this.users.update((list) =>
      list.map((u) => (u.id === updated.id ? updated : u)),
    );
  }
}
