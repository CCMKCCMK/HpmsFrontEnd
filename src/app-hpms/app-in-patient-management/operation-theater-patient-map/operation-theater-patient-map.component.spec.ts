import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OperationTheaterPatientMapComponent } from './operation-theater-patient-map.component';

describe('OperationTheaterPatientMapComponent', () => {
  let component: OperationTheaterPatientMapComponent;
  let fixture: ComponentFixture<OperationTheaterPatientMapComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OperationTheaterPatientMapComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OperationTheaterPatientMapComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
