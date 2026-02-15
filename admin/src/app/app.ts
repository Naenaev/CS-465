import { Component, signal } from '@angular/core';
import { TripListComponent } from './trip-list/trip-list';
import { TripAddComponent } from './trip-add/trip-add';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TripListComponent, TripAddComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('admin');
}
