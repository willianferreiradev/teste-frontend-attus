import { Component } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'lib-loading',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  templateUrl: './loading.html',
  styleUrls: ['./loading.scss'],
})
export class Loading {}
