import { Injectable, signal } from '@angular/core';
import { Room } from './room';

@Injectable({
  providedIn: 'root',
})
export class RoomStore {
  // mock data for now
  readonly rooms = signal<Room[]>([
    {
      id: 1,
      roomNumber: '101',
      type: 'Standard',
      floor: 1,
      beds: '1 Queen',
      maxGuests: 2,
      pricePerNight: 129,
      status: 'Available',
      amenities: ['Wi-Fi', 'Coffee maker'],
      description: 'A quiet room near the lobby with a queen bed and a work desk.',
    },
    {
      id: 2,
      roomNumber: '104',
      type: 'Standard',
      floor: 1,
      beds: '2 Double',
      maxGuests: 4,
      pricePerNight: 149,
      status: 'Occupied',
      amenities: ['Wi-Fi', 'Coffee maker', 'Mini fridge'],
      description: 'A family room with two double beds and a mini fridge.',
    },
    {
      id: 3,
      roomNumber: '112',
      type: 'Accessible',
      floor: 1,
      beds: '1 Queen',
      maxGuests: 2,
      pricePerNight: 129,
      status: 'Available',
      amenities: ['Wi-Fi', 'Roll-in shower', 'Grab bars'],
      description: 'A wheelchair accessible room with a roll-in shower.',
    },
  ]);

  // find one room by id
  getRoom(id: number): Room | undefined {
    return this.rooms().find(x => x.id === id);
  }
}
