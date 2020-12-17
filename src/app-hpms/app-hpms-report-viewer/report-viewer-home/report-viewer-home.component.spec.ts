import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportViewerHomeComponent } from './report-viewer-home.component';

describe('ReportViewerHomeComponent', () => {
  let component: ReportViewerHomeComponent;
  let fixture: ComponentFixture<ReportViewerHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ReportViewerHomeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportViewerHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
