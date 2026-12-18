import { inject, Service, Signal } from '@angular/core';
import { DriverDTO, newRideRequestDTO, Page, RideDTO, RiderDTO, RideRequestDTO } from '../core/models';
import { HttpClient, httpResource } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class RiderService {
    private readonly http = inject(HttpClient);


    requestRide(dto: newRideRequestDTO): Observable<RideRequestDTO> {
        return this.http.post<RideRequestDTO>('/api/rider/requestRide', dto);
    }

    cancelRide(rideId: number): Observable<RideDTO> {
        return this.http.post<RideDTO>(`/api/rider/cancelRide/${rideId}`, {});
    }

    rateDriver(rideId: number, rating: number): Observable<DriverDTO> {
        return this.http.post<DriverDTO>('/api/rider/rateDriver', { rideId, rating });
    }

    getMyProfile(): Observable<RiderDTO> {
        return this.http.get<RiderDTO>('/api/rider/getMyProfile');
    }

    getMyRides(pageOffset: number, pageSize: number): Observable<Page<RideDTO>> {
        return this.http.get<Page<RideDTO>>('/api/rider/getMyRides', { params: { pageOffset, pageSize } });
    }

    getProfileResource() {
        return httpResource<RiderDTO>(() => '/api/rider/getMyProfile');
    }

    getRidesResource(pageOffset: Signal<number>, pageSize: Signal<number>) {
        return httpResource<Page<RideDTO>>(() => ({
            url: '/api/rider/getMyRides',
            params: { pageOffset: pageOffset(), pageSize: pageSize() },
        }));
    }


}
