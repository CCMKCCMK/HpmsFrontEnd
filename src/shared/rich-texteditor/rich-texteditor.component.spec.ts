import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RichTexteditorComponent } from './rich-texteditor.component';

describe('RichTexteditorComponent', () => {
  let component: RichTexteditorComponent;
  let fixture: ComponentFixture<RichTexteditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RichTexteditorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RichTexteditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
