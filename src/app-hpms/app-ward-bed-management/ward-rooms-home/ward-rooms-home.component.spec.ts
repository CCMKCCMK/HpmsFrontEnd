import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WardRoomsHomeComponent } from './ward-rooms-home.component';

describe('WardRoomsHomeComponent', () => {
  let component: WardRoomsHomeComponent;
  let fixture: ComponentFixture<WardRoomsHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WardRoomsHomeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WardRoomsHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
