import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DrugFrequencyComponent } from './drug-frequency.component';

describe('DrugFrequencyComponent', () => {
  let component: DrugFrequencyComponent;
  let fixture: ComponentFixture<DrugFrequencyComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DrugFrequencyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DrugFrequencyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
