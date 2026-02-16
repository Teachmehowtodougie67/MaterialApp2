import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Page1Components } from './page1-components';

describe('Page1Components', () => {
  let component: Page1Components;
  let fixture: ComponentFixture<Page1Components>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Page1Components]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Page1Components);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
