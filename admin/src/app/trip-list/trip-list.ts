import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TripData, Trip } from '../trip-data';

@Component({
  selector: 'app-trip-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trip-list.html',
  styleUrl: './trip-list.css'
})
export class TripListComponent implements OnInit {

  trips: Trip[] = [];
  errorMessage = '';
  loading = true;

  constructor(private tripData: TripData) { }

  ngOnInit(): void {
    this.loading = true;

    this.tripData.getTrips().subscribe({
      next: (data: Trip[]) => {
        console.log('TRIPS FROM API:', data);
        this.trips = data;
        this.errorMessage = '';
        this.loading = false;
      },
      error: (err: unknown) => {
        console.error('Error loading trips:', err);
        this.trips = [];
        this.errorMessage = 'Could not load trips. Check console/network tab.';
        this.loading = false;
      }
    });
  }
}
