import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RiderProfile } from './rider-profile';

describe('RiderProfile', () => {
  let component: RiderProfile;
  let fixture: ComponentFixture<RiderProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RiderProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(RiderProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
