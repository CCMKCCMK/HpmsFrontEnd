import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportGroupbyItemComponent } from './report-groupby-item.component';

describe('ReportGroupbyItemComponent', () => {
  let component: ReportGroupbyItemComponent;
  let fixture: ComponentFixture<ReportGroupbyItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportGroupbyItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportGroupbyItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
