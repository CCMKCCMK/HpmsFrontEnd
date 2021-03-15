import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CameraFileUploadComponent } from './camera-file-upload.component';

describe('CameraFileUploadComponent', () => {
  let component: CameraFileUploadComponent;
  let fixture: ComponentFixture<CameraFileUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CameraFileUploadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CameraFileUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
