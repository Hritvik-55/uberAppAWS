import { Component, inject, signal } from '@angular/core';
import { RiderService } from '../rider-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaymentMethod, PointDTO, RideRequestDTO } from '../../core/models';
import { PointInput } from '../../shared/point-input/point-input';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';

@Component({
  imports: [PointInput, CurrencyPipe, MatButtonModule, MatSelectModule],
  selector: 'app-request-ride',
  styleUrl: './request-ride.scss',
  templateUrl: './request-ride.html',
})
export class RequestRide {
  private readonly riderService = inject(RiderService);
  private readonly snackbar = inject(MatSnackBar);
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
        this.saving.set(false)
      },
      error: (e) => {
        this.saving.set(false)
        this.snackbar.open(e.message, 'Close', { duration: 4000 })
      }
    })
  }
}
