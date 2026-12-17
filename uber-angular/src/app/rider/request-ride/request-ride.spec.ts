import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RequestRide } from './request-ride';

describe('RequestRide', () => {
  let component: RequestRide;
  let fixture: ComponentFixture<RequestRide>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestRide],
    }).compileComponents();

    fixture = TestBed.createComponent(RequestRide);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
