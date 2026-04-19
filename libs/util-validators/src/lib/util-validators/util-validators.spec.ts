import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UtilValidators } from './util-validators';

describe('UtilValidators', () => {
  let component: UtilValidators;
  let fixture: ComponentFixture<UtilValidators>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UtilValidators],
    }).compileComponents();

    fixture = TestBed.createComponent(UtilValidators);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
