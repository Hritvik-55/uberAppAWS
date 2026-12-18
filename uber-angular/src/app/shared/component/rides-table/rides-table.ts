import { Component, input, output } from '@angular/core';
import { RideDTO } from '../../../core/models';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { RideStatusPipe } from '../../pipe/ride-status/ride-status-pipe';

@Component({
  imports: [MatTableModule, MatButtonModule, MatSelectModule, CurrencyPipe, RideStatusPipe, DatePipe],
  selector: 'app-rides-table',
  styleUrl: './rides-table.scss',
  templateUrl: './rides-table.html',
})
export class RidesTable {
  rides = input.required<RideDTO[]>();
  cancel = output<number>();
  rate = output<{ rideId: number, rating: number }>()

  columns = ['id', 'status', 'fare', 'payment', 'created', 'actions'];

}
