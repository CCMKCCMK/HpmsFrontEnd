import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { HpmsPdfViewerComponent } from './hpms-pdf-viewer.component';

describe('HpmsPdfViewerComponent', () => {
  let component: HpmsPdfViewerComponent;
  let fixture: ComponentFixture<HpmsPdfViewerComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ HpmsPdfViewerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsPdfViewerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
