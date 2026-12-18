import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DriverRides } from './driver-rides';

describe('DriverRides', () => {
  let component: DriverRides;
  let fixture: ComponentFixture<DriverRides>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DriverRides],
    }).compileComponents();

    fixture = TestBed.createComponent(DriverRides);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
