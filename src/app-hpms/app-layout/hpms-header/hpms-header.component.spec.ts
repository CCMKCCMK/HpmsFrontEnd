import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HpmsHeaderComponent } from './hpms-header.component';

describe('HpmsHeaderComponent', () => {
  let component: HpmsHeaderComponent;
  let fixture: ComponentFixture<HpmsHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HpmsHeaderComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
