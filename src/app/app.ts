import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from 'libs/auth/src/lib/auth.service';
import { Header } from 'libs/ui/src/lib/header/header';
@Component({
  imports: [RouterModule, Header, CommonModule],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly auth = inject(AuthService);
}
