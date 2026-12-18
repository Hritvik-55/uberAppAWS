import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Service, Signal } from '@angular/core';
import { Observable } from 'rxjs';
import { DriverDTO, Page, RideDTO, RiderDTO } from '../../core/models';

@Service()
export class DriverService {
    private readonly http = inject(HttpClient);

    // takes a RIDE REQUEST id; everything else below takes a RIDE id
    acceptRide(rideRequestId: number): Observable<RideDTO> {
        return this.http.post<RideDTO>(`/api/drivers/acceptRide/${rideRequestId}`, {});
    }

    startRide(rideId: number, otp: string): Observable<RideDTO> {
        return this.http.post<RideDTO>(`/api/drivers/startRide/${rideId}`, { otp });
    }

    endRide(rideId: number): Observable<RideDTO> {
        return this.http.post<RideDTO>(`/api/drivers/endRide/${rideId}`, {});
    }

    cancelRide(rideId: number): Observable<RideDTO> {
        return this.http.post<RideDTO>(`/api/drivers/cancelRide/${rideId}`, {});
    }

    rateRider(rideId: number, rating: number): Observable<RiderDTO> {
        return this.http.post<RiderDTO>('/api/drivers/rateRider', { rideId, rating });
    }

    getProfileResource() {
        return httpResource<DriverDTO>(() => '/api/drivers/getMyProfile');
    }

    getRidesResource(pageOffset: Signal<number>, pageSize: Signal<number>) {
        return httpResource<Page<RideDTO>>(() => ({
            url: '/api/drivers/getMyRides',
            params: { pageOffset: pageOffset(), pageSize: pageSize() },
        }));
    }
}
