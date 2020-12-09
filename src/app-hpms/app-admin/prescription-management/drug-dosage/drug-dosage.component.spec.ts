import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DrugDosageComponent } from './drug-dosage.component';

describe('DrugDosageComponent', () => {
  let component: DrugDosageComponent;
  let fixture: ComponentFixture<DrugDosageComponent>;

  beforeEach(async(() => {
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
