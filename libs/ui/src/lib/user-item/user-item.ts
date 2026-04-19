import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { User } from '@nx-attus/data-access-users';

@Component({
  selector: 'lib-user-item',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatListModule],
  templateUrl: './user-item.html',
  styleUrls: ['./user-item.scss'],
})
export class UserItem {
  user = input.required<User>();
  edit = output<User>();
}
