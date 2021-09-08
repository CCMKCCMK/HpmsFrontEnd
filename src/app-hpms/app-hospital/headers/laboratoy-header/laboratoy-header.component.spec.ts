import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { LaboratoyHeaderComponent } from './laboratoy-header.component';

describe('LaboratoyHeaderComponent', () => {
  let component: LaboratoyHeaderComponent;
  let fixture: ComponentFixture<LaboratoyHeaderComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ LaboratoyHeaderComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LaboratoyHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
