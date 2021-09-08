import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PharmacyHeaderComponent } from './pharmacy-header.component';

describe('PharmacyHeaderComponent', () => {
  let component: PharmacyHeaderComponent;
  let fixture: ComponentFixture<PharmacyHeaderComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PharmacyHeaderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PharmacyHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
