import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { User, UserFilter, PaginatedResponse } from './user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/users';

  getUsers(filter: UserFilter): Observable<PaginatedResponse<User>> {
    let params = new HttpParams()
      .set('_page', filter.page)
      .set('_limit', filter.perPage);

    if (filter.name) {
      params = params.set('name_like', filter.name);
    }

    return this.http
      .get<User[]>(this.apiUrl, { params, observe: 'response' })
      .pipe(
        map((res: HttpResponse<User[]>) => {
          const total =
            Number(res.headers.get('X-Total-Count')) || res.body?.length || 0;
          return {
            data: res.body ?? [],
            items: total,
            pages: Math.ceil(total / filter.perPage),
            first: 1,
            last: Math.ceil(total / filter.perPage),
            next:
              filter.page < Math.ceil(total / filter.perPage)
                ? filter.page + 1
                : null,
            prev: filter.page > 1 ? filter.page - 1 : null,
          };
        }),
      );
  }

  createUser(user: Omit<User, 'id'>): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${id}`, user);
  }
}
