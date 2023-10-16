import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextEditorReportListComponent } from './text-editor-report-list.component';

describe('TextEditorReportListComponent', () => {
  let component: TextEditorReportListComponent;
  let fixture: ComponentFixture<TextEditorReportListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TextEditorReportListComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TextEditorReportListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
