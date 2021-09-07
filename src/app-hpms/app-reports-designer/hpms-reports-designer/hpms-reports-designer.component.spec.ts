import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { HpmsReportsDesignerComponent } from './hpms-reports-designer.component';

describe('HpmsReportsDesignerComponent', () => {
  let component: HpmsReportsDesignerComponent;
  let fixture: ComponentFixture<HpmsReportsDesignerComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ HpmsReportsDesignerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsReportsDesignerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
