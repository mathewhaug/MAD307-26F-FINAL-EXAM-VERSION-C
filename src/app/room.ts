// one room from the api
export interface Room {
  id: number;
  roomNumber: string;
  type: string;
  floor: number;
  beds: string;
  maxGuests: number;
  pricePerNight: number;
  status: string;
  amenities: string[];
  description: string;
}
