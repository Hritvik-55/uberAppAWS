import { Component, inject, linkedSignal, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { RidesTable } from '../../shared/component/rides-table/rides-table';
import { DriverService } from '../service/driver-service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  imports: [MatTableModule, MatPaginatorModule, MatButtonModule, MatSelectModule, RidesTable],
  selector: 'app-driver-rides',
  styleUrl: './driver-rides.scss',
  templateUrl: './driver-rides.html',
})
export class DriverRides {
  private readonly driverService = inject(DriverService);
  private readonly snackbar = inject(MatSnackBar);

  pageSize = signal(5);
  pageOffset = linkedSignal(() => { this.pageSize(); return 0; });

  rides = this.driverService.getRidesResource(this.pageOffset, this.pageSize);


  onPage(e: PageEvent) {
    if (e.pageSize !== this.pageSize()) {
      this.pageSize.set(e.pageSize);
    }
    else {
      this.pageOffset.set(e.pageIndex);
    }

  }

  cancel(rideId: number) {
    this.driverService.cancelRide(rideId).subscribe({
      next: () => this.rides.reload(),
      error: (e: Error) => {
        this.snackbar.open(e.message, 'Close', { duration: 4000 })
      }
    })
  }

  rate(rideId: number, rating: number) {
    this.driverService.rateRider(rideId, rating).subscribe({
      next: () => this.rides.reload(),
      error: (e: Error) => {
        this.snackbar.open(e.message, 'Close', { duration: 4000 })
      }
    })
  }
}
