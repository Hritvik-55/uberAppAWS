import { Component, DestroyRef, inject, signal } from '@angular/core';
import { RiderService } from '../rider-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaymentMethod, PointDTO, RideDTO, RideRequestDTO } from '../../core/models';
import { PointInput } from '../../shared/point-input/point-input';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { filter, switchMap, takeWhile, timer, map } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RideStatusPipe } from '../../shared/pipe/ride-status/ride-status-pipe';

@Component({
  imports: [PointInput, CurrencyPipe, MatButtonModule, MatSelectModule, RideStatusPipe],
  selector: 'app-request-ride',
  styleUrl: './request-ride.scss',
  templateUrl: './request-ride.html',
})
export class RequestRide {
  private readonly riderService = inject(RiderService);
  private readonly snackbar = inject(MatSnackBar);
  private readonly destroyRef = inject(DestroyRef);
  ride = signal<RideDTO | null>(null);
  pickup = signal<PointDTO | null>(null);
  dropoff = signal<PointDTO | null>(null);
  paymentMethod = signal<PaymentMethod>('CASH');
  saving = signal<boolean>(false);
  request = signal<RideRequestDTO | null>(null);

  requestRide() {
    const pickUpLocation = this.pickup();
    const dropOffLocation = this.dropoff();

    if (pickUpLocation == null || dropOffLocation == null) return;

    this.saving.set(true);
    this.riderService.requestRide({ pickUpLocation, dropOffLocation, paymentMethod: this.paymentMethod() }).subscribe({
      next: (r) => {
        this.request.set(r);
        this.startPolling(r);
        this.saving.set(false)
      },
      error: (e) => {
        this.saving.set(false)
        this.snackbar.open(e.message, 'Close', { duration: 4000 })
      }
    })
  }

  startPolling(req: RideRequestDTO) {
    timer(0, 5000).pipe(
      switchMap(() => this.riderService.getMyRides(0, 1)),
      map(page => page.content[0]),
      filter(ride => !!ride && new Date(ride.createdTime) > new Date(req.requestedTime)),
      takeWhile(ride => ride.rideStatus !== 'CANCELLED' && ride.rideStatus !== 'ENDED', true),
      takeUntilDestroyed(this.destroyRef)).subscribe(
        ride => this.ride.set(ride));
  }

  cancel(rideId: number) {
    this.riderService.cancelRide(rideId).subscribe({
      next: (r) => {
        this.ride.set(r);
      },
      error: (e) => {
        this.snackbar.open(e.message, 'Close', { duration: 4000 })
      }
    })

  }

  newRide() {
    this.request.set(null);
    this.ride.set(null);

  }
}
