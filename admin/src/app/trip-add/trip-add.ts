import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TripData, NewTrip, Trip } from '../trip-data';

@Component({
  selector: 'app-trip-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-add.html',
  styleUrl: './trip-add.css'
})
export class TripAddComponent {

  newTrip: NewTrip = {
    code: '',
    name: '',
    length: '',
    start: '',
    resort: '',
    perPerson: '',
    image: '',
    description: ''
  };

  constructor(private tripData: TripData) { }

  onSubmit(): void {
    this.tripData.addTrip(this.newTrip).subscribe({
      next: (created: Trip) => {
        console.log('Trip created:', created);
        alert('Trip added successfully');

        // reset form model (simpler than reloading the whole page)
        this.newTrip = {
          code: '',
          name: '',
          length: '',
          start: '',
          resort: '',
          perPerson: '',
          image: '',
          description: ''
        };
      },
      error: (err: unknown) => {
        console.error('Error adding trip:', err);
        alert('Error adding trip. Check console/network tab.');
      }
    });
  }
}
