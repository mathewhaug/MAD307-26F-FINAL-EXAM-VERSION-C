# MAD 307 Final Exam - Version C (Harbourview Hotel)

Starter project for the final exam.

## Getting started

```bash
npm install
ng serve
```

Open `http://localhost:4200/`.


## What is in the starter

| File | What it is |
| --- | --- |
| `src/app/room.ts` | `Room` interface |
| `src/app/room-store.ts` | `RoomStore` service with three hard-coded rooms |
| `src/app/room-list/` | `RoomList` page, path `''` |
| `src/app/room-detail/` | `RoomDetail` page, path `rooms/:id` |
| `src/app/booking-form/` | `BookingForm` page, path `booking`, plain HTML form |
| `src/app/app.routes.ts` | the routes |

## API documentation

The API is read-only and only supports `GET` requests. No key or login is needed.

### Base URL

```
https://mad307.roadwork.ca/c
```

### Forming a request

Every request is the base URL, then the endpoint path. Every path ends in `.json`.

```
<base url> + <endpoint>
https://mad307.roadwork.ca/c + /rooms.json
```

### Endpoints

| Method | Endpoint | Returns |
| --- | --- | --- |
| GET | `/rooms.json` | all rooms, wrapped in a list response |
| GET | `/rooms/{id}.json` | one room. Replace `{id}` with the room's id |

#### GET /rooms.json

Full URL: `https://mad307.roadwork.ca/c/rooms.json`

The rooms are **not** returned as a plain array. They are inside `results`:

```json
{
  "count": 12,
  "results": [
    { "id": 1, "roomNumber": "101", ... },
    { "id": 2, "roomNumber": "104", ... }
  ]
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `count` | number | how many rooms are in `results` |
| `results` | array of rooms | each item has the same shape as a single room below |

#### GET /rooms/{id}.json

Full URL for room 3: `https://mad307.roadwork.ca/c/rooms/3.json`

This returns one room object on its own, with no wrapper:

```json
{
  "id": 1,
  "roomNumber": "101",
  "type": "Standard",
  "floor": 1,
  "beds": "1 Queen",
  "maxGuests": 2,
  "pricePerNight": 129,
  "status": "Available",
  "amenities": [
    "Wi-Fi",
    "Coffee maker"
  ],
  "description": "A quiet room near the lobby with a queen bed and a work desk."
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `id` | number | 1 to 12 |
| `roomNumber` | string | a string, for example `"101"` |
| `type` | string | `Standard`, `Deluxe`, `Suite` or `Accessible` |
| `floor` | number |  |
| `beds` | string | for example `1 Queen` |
| `maxGuests` | number |  |
| `pricePerNight` | number | in dollars |
| `status` | string | `Available`, `Occupied`, `Cleaning` or `Maintenance` |
| `amenities` | array of strings |  |
| `description` | string |  |

### Errors

An id that does not exist, for example `/rooms/99.json`, returns status **404**.

### Tip

Paste any of the URLs above into your browser to see the real data before you write code.
