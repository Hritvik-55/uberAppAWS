import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RidesTable } from './rides-table';

describe('RidesTable', () => {
  let component: RidesTable;
  let fixture: ComponentFixture<RidesTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RidesTable],
    }).compileComponents();

    fixture = TestBed.createComponent(RidesTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
