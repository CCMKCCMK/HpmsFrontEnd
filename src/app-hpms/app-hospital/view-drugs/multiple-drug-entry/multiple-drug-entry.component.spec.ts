import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MultipleDrugEntryComponent } from './multiple-drug-entry.component';

describe('MultipleDrugEntryComponent', () => {
  let component: MultipleDrugEntryComponent;
  let fixture: ComponentFixture<MultipleDrugEntryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MultipleDrugEntryComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MultipleDrugEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
