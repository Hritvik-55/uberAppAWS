import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PointInput } from './point-input';

describe('PointInput', () => {
  let component: PointInput;
  let fixture: ComponentFixture<PointInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PointInput],
    }).compileComponents();

    fixture = TestBed.createComponent(PointInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
