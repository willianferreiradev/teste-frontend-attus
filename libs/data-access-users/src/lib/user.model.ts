export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  phoneType: 'celular' | 'telefone';
  cpf: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  items: number;
  pages: number;
  first: number;
  last: number;
  next: number | null;
  prev: number | null;
}

export interface UserFilter {
  page: number;
  perPage: number;
  name?: string;
}
