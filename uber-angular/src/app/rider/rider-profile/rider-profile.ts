import { Component, inject } from '@angular/core';
import { RiderService } from '../rider-service';

@Component({
  imports: [],
  selector: 'app-rider-profile',
  styleUrl: './rider-profile.scss',
  templateUrl: './rider-profile.html',
})
export class RiderProfile {
  private readonly riderService = inject(RiderService);
  profile = this.riderService.getProfileResource();
}
