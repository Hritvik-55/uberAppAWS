import { Component } from '@angular/core';
import { RequestRide } from '../request-ride/request-ride';

@Component({
  imports: [RequestRide],
  selector: 'app-rider-home',
  styleUrl: './rider-home.scss',
  templateUrl: './rider-home.html',
})
export class RiderHome { }
