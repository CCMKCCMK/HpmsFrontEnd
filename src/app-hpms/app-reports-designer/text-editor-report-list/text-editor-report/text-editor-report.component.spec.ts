import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TextEditorReportComponent } from './text-editor-report.component';

describe('TextEditorReportComponent', () => {
  let component: TextEditorReportComponent;
  let fixture: ComponentFixture<TextEditorReportComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TextEditorReportComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TextEditorReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
