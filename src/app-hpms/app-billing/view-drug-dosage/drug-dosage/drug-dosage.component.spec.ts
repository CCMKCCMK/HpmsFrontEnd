import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DrugDosageComponent } from './drug-dosage.component';

describe('DrugDosageComponent', () => {
  let component: DrugDosageComponent;
  let fixture: ComponentFixture<DrugDosageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DrugDosageComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrugDosageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
