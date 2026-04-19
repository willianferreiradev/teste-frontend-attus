import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PaginatedResponse, User, UserFilter } from './user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:3000/users';

  getUsers(filter: UserFilter): Observable<PaginatedResponse<User>> {
    let params = new HttpParams()
      .set('_page', filter.page)
      .set('_per_page', filter.perPage);

    if (filter.name) {
      params = params.set('name', filter.name);
    }

    return this.http.get<PaginatedResponse<User>>(this.apiUrl, { params });
  }

  createUser(user: Omit<User, 'id'>): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  updateUser(id: number, user: Partial<User>): Observable<User> {
    return this.http.patch<User>(`${this.apiUrl}/${id}`, user);
  }
}
