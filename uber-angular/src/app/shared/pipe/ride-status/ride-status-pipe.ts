import { Pipe, PipeTransform } from '@angular/core';
import { RideStatus } from '../../../core/models';

@Pipe({
  name: 'rideStatus',
})
export class RideStatusPipe implements PipeTransform {
  transform(status: RideStatus): string {
    switch (status) {
      case 'CANCELLED':
        return 'Ride Cancelled';
      case 'CONFIRMED': return 'Driver on the way'
      case 'ENDED': return 'Completed'
      case 'ONGOING': return 'On Trip'

    }

  }
}
