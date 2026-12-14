import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RoomStore } from '../room-store';

@Component({
  selector: 'app-room-list',
  imports: [RouterLink],
  templateUrl: './room-list.html',
  styleUrl: './room-list.css',
})
export class RoomList {
  private roomStore = inject(RoomStore);

  rooms = this.roomStore.rooms;
}
