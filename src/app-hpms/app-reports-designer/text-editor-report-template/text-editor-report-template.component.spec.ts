import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextEditorReportTemplateComponent } from './text-editor-report-template.component';

describe('TextEditorReportTemplateComponent', () => {
  let component: TextEditorReportTemplateComponent;
  let fixture: ComponentFixture<TextEditorReportTemplateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TextEditorReportTemplateComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TextEditorReportTemplateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
