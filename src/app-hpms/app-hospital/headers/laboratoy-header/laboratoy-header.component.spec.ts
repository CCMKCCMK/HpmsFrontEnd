import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LaboratoyHeaderComponent } from './laboratoy-header.component';

describe('LaboratoyHeaderComponent', () => {
  let component: LaboratoyHeaderComponent;
  let fixture: ComponentFixture<LaboratoyHeaderComponent>;

  beforeEach(async(() => {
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
