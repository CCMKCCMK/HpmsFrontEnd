import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HpmsQrCodeGeneratorComponent } from './hpms-qr-code-generator.component';

describe('HpmsQrCodeGeneratorComponent', () => {
  let component: HpmsQrCodeGeneratorComponent;
  let fixture: ComponentFixture<HpmsQrCodeGeneratorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HpmsQrCodeGeneratorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HpmsQrCodeGeneratorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
