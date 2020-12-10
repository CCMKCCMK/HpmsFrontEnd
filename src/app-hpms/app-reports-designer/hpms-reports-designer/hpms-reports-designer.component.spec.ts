import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HpmsReportsDesignerComponent } from './hpms-reports-designer.component';

describe('HpmsReportsDesignerComponent', () => {
  let component: HpmsReportsDesignerComponent;
  let fixture: ComponentFixture<HpmsReportsDesignerComponent>;

  beforeEach(async(() => {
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
