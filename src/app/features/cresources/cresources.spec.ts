import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cresources } from './cresources';

describe('Cresources', () => {
  let component: Cresources;
  let fixture: ComponentFixture<Cresources>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cresources]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cresources);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
