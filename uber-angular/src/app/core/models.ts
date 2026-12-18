// Mirrors uberApp/src/main/java/com/application/uberApp/dto and advices.
// Java Long/Double/Integer -> number, LocalDateTime -> ISO string without time zone, Set/List -> array.

export type Role = 'RIDER' | 'DRIVER' | 'ADMIN';
export type PaymentMethod = 'CASH' | 'WALLET';
export type RideStatus = 'CONFIRMED' | 'ONGOING' | 'ENDED' | 'CANCELLED';
export type RideRequestStatus = 'PENDING' | 'CONFIRMED' | 'CANCELLED';

/** Every response body from the backend is wrapped in this. */
export interface ApiResponse<T> {
  timeStamp: string;
  data: T | null;
  apiError: ApiError | null;
}

export interface ApiError {
  status: string; // HttpStatus name, e.g. "UNAUTHORIZED", "NOT_FOUND"
  message: string;
  subErrors: string[] | null;
}

/** Spring Data Page (only the fields the UI uses). */
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number; // current page, 0-based
  size: number;
}

/** GeoJSON point. coordinates are [longitude, latitude]: longitude FIRST. */
export interface PointDTO {
  coordinates: [number, number];
  type: 'Point';
}

export interface UserDTO {
  id: number;
  name: string;
  email: string;
  role: Role[]; // an array here, unlike the JWT's "roles" string
}

export interface RiderDTO {
  id: number;
  user: UserDTO;
  rating: number;
}

export interface DriverDTO {
  id: number;
  user: UserDTO;
  rating: number;
  available: boolean;
  vehicleId: string;
}

export interface RideRequestDTO {
  id: number;
  pickUpLocation: PointDTO; // capital U here...
  dropOffLocation: PointDTO;
  requestedTime: string;
  rider: RiderDTO;
  paymentMethod: PaymentMethod;
  rideRequestStatus: RideRequestStatus;
  fare: number;
}

export type newRideRequestDTO = Pick<RideRequestDTO, 'pickUpLocation' | 'dropOffLocation' | 'paymentMethod'>;


export interface RideDTO {
  id: number;
  rider: RiderDTO;
  driver: DriverDTO;
  pickupLocation: PointDTO; // ...lowercase u here
  dropOffLocation: PointDTO;
  rideStatus: RideStatus;
  createdTime: string;
  paymentMethod: PaymentMethod;
  fare: number;
  otp: string; // never show this on the driver side
  startedAt: string | null; // null until the ride starts
  endedAt: string | null; // null until the ride ends
  ratingGiven: number | null; // the rating the logged-in user gave; filled in by both getMyRides
}

export interface RatingDTO {
  rideId: number;
  rating: number; // 1-5, not checked by the backend
}

export interface LoginResponseDTO {
  accessToken: string;
}

export interface SignUpDTO {
  name: string,
  password: string,
  email: string
}
