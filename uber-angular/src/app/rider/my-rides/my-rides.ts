import { Component, inject, linkedSignal, signal } from '@angular/core';
import { RiderService } from '../rider-service';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RideStatusPipe } from '../../shared/pipe/ride-status/ride-status-pipe';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [MatTableModule, MatPaginatorModule, CurrencyPipe, DatePipe, RideStatusPipe, MatButtonModule, MatSelectModule],
  selector: 'app-my-rides',
  styleUrl: './my-rides.scss',
  templateUrl: './my-rides.html',
})
export class MyRides {
  private readonly riderService = inject(RiderService);
  private readonly snackbar = inject(MatSnackBar);

  pageSize = signal(5);
  pageOffset = linkedSignal(() => { this.pageSize(); return 0; });

  rides = this.riderService.getRidesResource(this.pageOffset, this.pageSize);

  columns = ['id', 'status', 'fare', 'payment', 'created', 'actions'];

  onPage(e: PageEvent) {
    if (e.pageSize !== this.pageSize()) {
      this.pageSize.set(e.pageSize);
    }
    else {
      this.pageOffset.set(e.pageIndex);
    }

  }

  cancel(rideId: number) {
    this.riderService.cancelRide(rideId).subscribe({
      next: () => this.rides.reload(),
      error: (e: Error) => {
        this.snackbar.open(e.message, 'Close', { duration: 4000 })
      }
    })
  }

  rate(rideId: number, rating: number) {
    this.riderService.rateDriver(rideId, rating).subscribe({
      next: () => this.rides.reload(),
      error: (e: Error) => {
        this.snackbar.open(e.message, 'Close', { duration: 4000 })
      }
    })
  }
}
