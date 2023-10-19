import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PoLayoutComponent } from './po-layout.component';

describe('PoLayoutComponent', () => {
  let component: PoLayoutComponent;
  let fixture: ComponentFixture<PoLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PoLayoutComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PoLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
