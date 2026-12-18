import { Component, inject, linkedSignal, signal } from '@angular/core';
import { DriverService } from '../service/driver-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RideDTO } from '../../core/models';
import { RideStatusPipe } from '../../shared/pipe/ride-status/ride-status-pipe';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  imports: [RideStatusPipe, MatButtonModule, MatSelectModule],
  selector: 'app-driver-home',
  styleUrl: './driver-home.scss',
  templateUrl: './driver-home.html',
})
export class DriverHome {
  private readonly driverService = inject(DriverService);
  private readonly snackBar = inject(MatSnackBar);
  profile = this.driverService.getProfileResource();
  latest = this.driverService.getRidesResource(signal(0), signal(1));
  current = linkedSignal<RideDTO | null>(() => {
    const ride = this.latest.value()?.content[0];
    return ride && (ride.rideStatus === 'ONGOING' || ride.rideStatus === 'CONFIRMED') ? ride : null;
  });

  accept(id: number) {
    this.driverService.acceptRide(id).subscribe({
      next: (r) => this.current.set(r),
      error: (e: Error) => {
        this.snackBar.open(e.message, 'Close', { duration: 4000 })
      }
    })
  }

  start(otp: string) {
    this.driverService.startRide(this.current()!.id, otp).subscribe({
      next: (r) => this.current.set(r),
      error: (e: Error) => {
        this.snackBar.open(e.message, 'Close', { duration: 4000 });
      }
    })
  }

  end(id: number) {
    this.driverService.endRide(id).subscribe({
      next: (r) => this.current.set(r),
      error: (e: Error) => {
        this.snackBar.open(e.message, 'Close', { duration: 4000 });
      }
    })
  }

  cancel(rideId: number) {
    this.driverService.cancelRide(rideId).subscribe({
      next: (r) => {
        this.current.set(null);
        this.snackBar.open('Ride cancelled', 'Close', { duration: 4000 })
      },
      error: (e: Error) => {
        this.snackBar.open(e.message, 'Close', { duration: 4000 });
      }
    })
  }

  rating(rideId: number, rating: number) {
    this.driverService.rateRider(rideId, rating).subscribe({
      next: () => this.current.set(null),
      error: (e: Error) => {
        this.snackBar.open(e.message, 'Close', { duration: 4000 });
      }
    })
  }
}
