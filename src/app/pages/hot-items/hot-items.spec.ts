import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HotItems } from './hot-items';

describe('HotItems', () => {
  let component: HotItems;
  let fixture: ComponentFixture<HotItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HotItems],
    }).compileComponents();

    fixture = TestBed.createComponent(HotItems);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
