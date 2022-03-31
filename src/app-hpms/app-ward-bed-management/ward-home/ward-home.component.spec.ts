import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WardHomeComponent } from './ward-home.component';

describe('WardHomeComponent', () => {
  let component: WardHomeComponent;
  let fixture: ComponentFixture<WardHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WardHomeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WardHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
