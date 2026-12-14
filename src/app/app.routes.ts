import { Routes } from '@angular/router';
import { RoomList } from './room-list/room-list';
import { RoomDetail } from './room-detail/room-detail';
import { BookingForm } from './booking-form/booking-form';

export const routes: Routes = [
  { path: '', component: RoomList },
  { path: 'rooms/:id', component: RoomDetail },
  { path: 'booking', component: BookingForm },
  { path: '**', redirectTo: '' },
];
