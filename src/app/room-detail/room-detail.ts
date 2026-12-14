import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Room } from '../room';
import { RoomStore } from '../room-store';

@Component({
  selector: 'app-room-detail',
  imports: [RouterLink],
  templateUrl: './room-detail.html',
  styleUrl: './room-detail.css',
})
export class RoomDetail {
  private roomStore = inject(RoomStore);

  // todo load this using the id from the route
  room = signal<Room | undefined>(undefined);
}
